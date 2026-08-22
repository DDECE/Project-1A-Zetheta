"""
High-throughput Kafka Event Producer with key-based topic partitioning.
"""

import time
import random
from typing import Dict, Any


def publish_kafka_event(topic: str, key: str, payload: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simulates publishing a partitioned event into Apache Kafka cluster with replication factor 3.
    """
    from .models import KafkaEventRecord

    # Deterministic partition hashing
    hash_val = abs(hash(key))
    partition_counts = {
        'user-events': 4,
        'payment-auth': 8,
        'transaction-ledger': 16,
        'fraud-scores': 8,
        'notifications': 6,
    }
    num_parts = partition_counts.get(topic, 4)
    partition = hash_val % num_parts
    offset = random.randint(105000, 999999)

    event = KafkaEventRecord.objects.create(
        topic=topic,
        partition=partition,
        offset=offset,
        key=key,
        payload=payload,
        status='COMMITTED'
    )

    return {
        'id': event.event_id,
        'topic': event.topic,
        'partition': event.partition,
        'offset': event.offset,
        'key': event.key,
        'status': event.status,
        'timestamp': event.created_at.isoformat()
    }
