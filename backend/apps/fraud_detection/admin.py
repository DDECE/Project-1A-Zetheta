from django.contrib import admin
from .models import FraudAssessmentLog

@admin.register(FraudAssessmentLog)
class FraudAssessmentLogAdmin(admin.ModelAdmin):
    list_display = ('assessment_id', 'buyer_email', 'score', 'status', 'model_name', 'inference_latency_ms', 'created_at')
    list_filter = ('status', 'model_name')
    search_fields = ('assessment_id', 'buyer_email')
