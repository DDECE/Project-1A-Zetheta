"""
Serializers for Transactions, Payment Requests, and Benchmarks.
"""

from rest_framework import serializers
from .models import TransactionRecord, WriteAheadLog


class ProcessPaymentRequestSerializer(serializers.Serializer):
    buyerEmail = serializers.EmailField()
    productId = serializers.CharField()
    quantity = serializers.IntegerField(default=1, min_value=1)
    unitPriceEUR = serializers.FloatField(min_value=0.01)
    idempotencyKey = serializers.CharField(required=False, allow_blank=True)
    shipping = serializers.DictField()
    card = serializers.DictField()


class TransactionRecordSerializer(serializers.ModelSerializer):
    txId = serializers.CharField(source='tx_id')
    buyerEmail = serializers.CharField(source='buyer_email')
    productId = serializers.CharField(source='product_id')
    amountEUR = serializers.FloatField(source='amount_eur')
    amountUSD = serializers.FloatField(source='amount_usd')
    shardNode = serializers.CharField(source='target_shard_node')
    targetDatabase = serializers.CharField(source='target_database')
    p99LatencyMs = serializers.FloatField(source='p99_latency_ms')

    class Meta:
        model = TransactionRecord
        fields = [
            'txId', 'buyerEmail', 'productId', 'quantity',
            'amountEUR', 'amountUSD', 'status', 'shardNode',
            'targetDatabase', 'p99LatencyMs', 'logs', 'created_at'
        ]
