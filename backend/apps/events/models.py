"""
Django Models for Distributed Kafka Event Logs & Outbox.
"""

from django.db import models
import uuid


class KafkaEventRecord(models.Model):
    TOPIC_CHOICES = [
        ('user-events', 'user-events'),
        ('payment-auth', 'payment-auth'),
        ('transaction-ledger', 'transaction-ledger'),
        ('fraud-scores', 'fraud-scores'),
        ('notifications', 'notifications'),
    ]

    event_id = models.CharField(max_length=64, unique=True, default=uuid.uuid4)
    topic = models.CharField(max_length=64, choices=TOPIC_CHOICES, db_index=True)
    partition = models.PositiveIntegerField(default=0)
    offset = models.PositiveIntegerField(default=104928)
    key = models.CharField(max_length=128, db_index=True)
    payload = models.JSONField(default=dict)
    status = models.CharField(max_length=32, default='COMMITTED')
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        verbose_name = 'Kafka Event Record'
        verbose_name_plural = 'Kafka Event Records'
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.topic}:P{self.partition}:O{self.offset}] {self.key} ({self.status})"
