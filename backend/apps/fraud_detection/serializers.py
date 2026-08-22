from rest_framework import serializers
from .models import FraudAssessmentLog


class EvaluateFraudRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()
    securityCode = serializers.CharField(required=False, allow_blank=True, default='')
    cardNumber = serializers.CharField(required=False, allow_blank=True, default='')
    amountEUR = serializers.FloatField(min_value=0.01)


class FraudAssessmentLogSerializer(serializers.ModelSerializer):
    assessmentId = serializers.CharField(source='assessment_id')
    buyerEmail = serializers.CharField(source='buyer_email')
    modelName = serializers.CharField(source='model_name')
    inferenceLatencyMs = serializers.FloatField(source='inference_latency_ms')

    class Meta:
        model = FraudAssessmentLog
        fields = ['assessmentId', 'buyerEmail', 'score', 'status', 'modelName', 'factors', 'inferenceLatencyMs', 'created_at']
