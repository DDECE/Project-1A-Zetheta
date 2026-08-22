from django.contrib import admin
from .models import TransactionRecord, WriteAheadLog, IdempotencyRecord

@admin.register(TransactionRecord)
class TransactionRecordAdmin(admin.ModelAdmin):
    list_display = ('tx_id', 'buyer_email', 'product_id', 'amount_eur', 'status', 'target_shard_node', 'p99_latency_ms', 'created_at')
    list_filter = ('status', 'target_shard_node', 'target_database')
    search_fields = ('tx_id', 'buyer_email', 'idempotency_key')

@admin.register(WriteAheadLog)
class WriteAheadLogAdmin(admin.ModelAdmin):
    list_display = ('lsn', 'tx_id', 'block_id', 'operation', 'committed', 'created_at')
    list_filter = ('operation', 'committed')

@admin.register(IdempotencyRecord)
class IdempotencyRecordAdmin(admin.ModelAdmin):
    list_display = ('idempotency_key', 'tx_id', 'created_at', 'expires_at')
    search_fields = ('idempotency_key', 'tx_id')
