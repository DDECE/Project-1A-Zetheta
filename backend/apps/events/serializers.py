from rest_framework import serializers
from .models import KafkaEventRecord


class KafkaEventRecordSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='event_id')
    timestamp = serializers.DateTimeField(source='created_at')

    class Meta:
        model = KafkaEventRecord
        fields = ['id', 'topic', 'partition', 'offset', 'key', 'payload', 'status', 'timestamp']
