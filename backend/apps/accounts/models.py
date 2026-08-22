"""
Django Models for Accounts, Sharded User Blocks, and Row-Based Storage.
"""

from django.db import models, transaction
from django.contrib.auth.models import User
from decimal import Decimal


class ShardBlock(models.Model):
    """
    Represents an isolated physical row block inside a designated database shard node.
    Enforces ACID atomicity and key-based partitioning.
    """
    block_id = models.CharField(max_length=32, unique=True, db_index=True)
    shard_key = models.CharField(max_length=128, db_index=True, help_text="Email or User GUID used as partitioning key")
    user_username = models.CharField(max_length=64, db_index=True)
    phone_number = models.CharField(max_length=32)
    user_balance = models.DecimalField(max_digits=12, decimal_places=2, default=Decimal('0.00'))
    
    # JSON-compatible serialized fields
    transactional_history = models.JSONField(default=list, blank=True)
    logs_data = models.JSONField(default=list, blank=True)
    session_data = models.CharField(max_length=255, default='SESS-EU-ACTIVE')
    event_data = models.CharField(max_length=255, default='KAFKA_OFFSET_0: Initialized')
    
    server_node = models.CharField(max_length=64, default='Shard-Node-01 (Frankfurt)')
    row_index = models.PositiveIntegerField(default=0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Shard Block Row'
        verbose_name_plural = 'Shard Block Rows'
        indexes = [
            models.Index(fields=['shard_key', 'server_node']),
        ]

    def __str__(self):
        return f"{self.block_id} [{self.server_node}] - {self.shard_key} (Bal: €{self.user_balance})"


class UserShippingAddress(models.Model):
    """
    User shipping profile matching the exact requirements:
    Replaces Street Address 2 (optional) with Security Code (Shard KYC).
    """
    email = models.EmailField(db_index=True)
    country = models.CharField(max_length=64, default="Germany")
    first_name = models.CharField(max_length=64, default="Derin")
    last_name = models.CharField(max_length=64, default="Daja")
    street_address = models.CharField(max_length=255, default="Friedrichstraße 42")
    security_code = models.CharField(
        max_length=64,
        default="SEC-8942",
        help_text="Replaced Street Address 2 (Optional) with Shard KYC Security Code"
    )
    zip_code = models.CharField(max_length=32, default="10117")
    city = models.CharField(max_length=64, default="Berlin")
    country_code = models.CharField(max_length=8, default="+49")
    phone = models.CharField(max_length=32, default="1768923011")
    
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'User Shipping Address'
        verbose_name_plural = 'User Shipping Addresses'

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.email})"
