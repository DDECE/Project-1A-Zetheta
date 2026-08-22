"""
API Views for Kafka Event Feeds & Live Telemetry.
"""

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import KafkaEventRecord
from .serializers import KafkaEventRecordSerializer
from .kafka_producer import publish_kafka_event


class KafkaEventListView(APIView):
    """
    Returns recent live Kafka event stream across all 5 topic partitions.
    """
    def get(self, request):
        topic = request.query_params.get('topic', None)
        queryset = KafkaEventRecord.objects.all()
        if topic:
            queryset = queryset.filter(topic=topic)

        serializer = KafkaEventRecordSerializer(queryset[:40], many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        topic = request.data.get('topic', 'user-events')
        key = request.data.get('key', 'anonymous')
        payload = request.data.get('payload', {})
        
        result = publish_kafka_event(topic, key, payload)
        return Response(result, status=status.HTTP_201_CREATED)
