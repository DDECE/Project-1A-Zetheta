"""
Django Models for Transactions, Write-Ahead Logs (WAL), and Idempotency Keys.
"""

from django.db import models
import uuid
from decimal import Decimal


class TransactionRecord(models.Model):
    STATUS_CHOICES = [
        ('INITIATED', 'Initiated'),
        ('FRAUD_VERIFIED', 'Fraud Verified (ML Pass)'),
        ('2PC_PREPARED', '2PC Phase 1 Prepared'),
        ('COMMITTED', '2PC Phase 2 Committed'),
        ('SETTLED', 'SEPA / Card Settled'),
        ('ROLLED_BACK', 'Rolled Back (Saga Compensation)'),
        ('FAILED', 'Transaction Failed'),
    ]

    tx_id = models.CharField(max_length=64, unique=True, db_index=True, default=uuid.uuid4)
    idempotency_key = models.CharField(max_length=128, unique=True, db_index=True)
    
    buyer_email = models.EmailField(db_index=True)
    product_id = models.CharField(max_length=64, db_index=True)
    quantity = models.PositiveIntegerField(default=1)
    
    amount_eur = models.DecimalField(max_digits=12, decimal_places=2)
    amount_usd = models.DecimalField(max_digits=12, decimal_places=2)
    
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default='INITIATED', db_index=True)
    
    target_shard_node = models.CharField(max_length=64, default='Shard-Node-01 (Frankfurt)')
    target_database = models.CharField(max_length=32, default='shard_01')
    
    fraud_risk_score = models.FloatField(default=0.02)
    p99_latency_ms = models.FloatField(default=4.8)
    
    logs = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Transaction Record'
        verbose_name_plural = 'Transaction Records'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.tx_id} - €{self.amount_eur} [{self.status}] on {self.target_shard_node}"


class WriteAheadLog(models.Model):
    """
    Synchronous Write-Ahead Logging (WAL) record ensuring ACID durability.
    """
    lsn = models.BigAutoField(primary_key=True)
    tx_id = models.CharField(max_length=64, db_index=True)
    block_id = models.CharField(max_length=32, db_index=True)
    operation = models.CharField(max_length=32)  # DEBIT, CREDIT, REPLICATE
    payload = models.JSONField(default=dict)
    committed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Write-Ahead Log (WAL)'
        verbose_name_plural = 'Write-Ahead Logs (WAL)'
        ordering = ['-lsn']


class IdempotencyRecord(models.Model):
    """
    Prevents duplicate double-spending on network retries.
    """
    idempotency_key = models.CharField(max_length=128, primary_key=True)
    tx_id = models.CharField(max_length=64)
    response_payload = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    class Meta:
        verbose_name = 'Idempotency Lock'
        verbose_name_plural = 'Idempotency Locks'
