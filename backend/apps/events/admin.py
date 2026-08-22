from django.contrib import admin
from .models import KafkaEventRecord

@admin.register(KafkaEventRecord)
class KafkaEventRecordAdmin(admin.ModelAdmin):
    list_display = ('event_id', 'topic', 'partition', 'offset', 'key', 'status', 'created_at')
    list_filter = ('topic', 'status')
    search_fields = ('event_id', 'key')
