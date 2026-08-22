"""
Django Models for Fraud Assessment Logs and Real-time ML Inference Audits.
"""

from django.db import models


class FraudAssessmentLog(models.Model):
    assessment_id = models.CharField(max_length=64, unique=True, db_index=True)
    buyer_email = models.EmailField(db_index=True)
    score = models.FloatField()
    status = models.CharField(max_length=32)
    model_name = models.CharField(max_length=128, default='HTTPE-FraudNet-v4.2')
    factors = models.JSONField(default=list)
    inference_latency_ms = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Fraud Assessment Log'
        verbose_name_plural = 'Fraud Assessment Logs'
        ordering = ['-created_at']

    def __str__(self):
        return f"[{self.status}] {self.buyer_email} - Score: {self.score} ({self.model_name})"
