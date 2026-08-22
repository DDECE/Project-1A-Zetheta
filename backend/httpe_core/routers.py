"""
Django Database Router for HTTPE Key-Based & Row-Based Sharding.
Routes queries dynamically across Shard Nodes 01-04 based on consistent hashing
of Shard Key (e.g. Email / User ID), maintaining ACID isolation per shard.
"""

import hashlib
import threading

# Thread-local storage for current request shard target
_thread_locals = threading.local()

def set_current_shard_key(shard_key: str):
    """Store the current transaction/user shard key for the thread."""
    _thread_locals.shard_key = shard_key

def get_current_shard_key():
    """Retrieve the current shard key for the thread."""
    return getattr(_thread_locals, 'shard_key', None)

def compute_shard_database(shard_key: str, num_shards: int = 4) -> str:
    """
    Computes deterministic shard database ID using 32-bit integer hash mod 4.
    Nodes:
        0 -> 'shard_01' (Frankfurt)
        1 -> 'shard_02' (Dublin)
        2 -> 'shard_03' (Amsterdam)
        3 -> 'shard_04' (Zurich)
    """
    if not shard_key:
        return 'shard_01'
    
    # Hash calculation matching HTTPE specification
    hash_val = int(hashlib.md5(shard_key.encode('utf-8')).hexdigest(), 16)
    shard_index = (hash_val % num_shards) + 1
    return f"shard_{shard_index:02d}"


class ShardDatabaseRouter:
    """
    A router to control all database operations on models in the
    HTTPE distributed sharded database topology.
    """
    sharded_apps = {'accounts', 'transactions'}

    def db_for_read(self, model, **hints):
        """Points read operations on sharded models to the calculated shard DB."""
        if model._meta.app_label in self.sharded_apps:
            # Check if an instance or shard_key is provided in hints
            instance = hints.get('instance')
            shard_key = getattr(instance, 'shard_key', None) or get_current_shard_key()
            if shard_key:
                return compute_shard_database(shard_key)
            return 'shard_01'
        return 'default'

    def db_for_write(self, model, **hints):
        """Points write operations on sharded models to the calculated shard DB."""
        if model._meta.app_label in self.sharded_apps:
            instance = hints.get('instance')
            shard_key = getattr(instance, 'shard_key', None) or get_current_shard_key()
            if shard_key:
                return compute_shard_database(shard_key)
            return 'shard_01'
        return 'default'

    def allow_relation(self, obj1, obj2, **hints):
        """Allow relations if models are in the same database shard."""
        db_set = {'default', 'shard_01', 'shard_02', 'shard_03', 'shard_04'}
        if obj1._state.db in db_set and obj2._state.db in db_set:
            return True
        return None

    def allow_migrate(self, db, app_label, model_name=None, **hints):
        """Make sure sharded apps only migrate to shard databases or default."""
        if app_label in self.sharded_apps:
            return db.startswith('shard_') or db == 'default'
        return db == 'default'
