"""
Serializers for Accounts, Shard Blocks, and Shipping Info.
"""

from rest_framework import serializers
from .models import ShardBlock, UserShippingAddress


class ShardBlockSerializer(serializers.ModelSerializer):
    blockId = serializers.CharField(source='block_id')
    shardKey = serializers.CharField(source='shard_key')
    userUsername = serializers.CharField(source='user_username')
    phoneNumber = serializers.CharField(source='phone_number')
    userBalance = serializers.FloatField(source='user_balance')
    transactionalHistory = serializers.ListField(source='transactional_history')
    logsData = serializers.ListField(source='logs_data')
    sessionData = serializers.CharField(source='session_data')
    eventData = serializers.CharField(source='event_data')
    serverNode = serializers.CharField(source='server_node')
    rowIndex = serializers.IntegerField(source='row_index')

    class Meta:
        model = ShardBlock
        fields = [
            'blockId', 'shardKey', 'userUsername', 'phoneNumber',
            'userBalance', 'transactionalHistory', 'logsData',
            'sessionData', 'eventData', 'serverNode', 'rowIndex'
        ]


class UserShippingAddressSerializer(serializers.ModelSerializer):
    firstName = serializers.CharField(source='first_name')
    lastName = serializers.CharField(source='last_name')
    streetAddress = serializers.CharField(source='street_address')
    securityCode = serializers.CharField(source='security_code')
    zipCode = serializers.CharField(source='zip_code')
    countryCode = serializers.CharField(source='country_code')

    class Meta:
        model = UserShippingAddress
        fields = [
            'email', 'country', 'firstName', 'lastName',
            'streetAddress', 'securityCode', 'zipCode',
            'city', 'countryCode', 'phone'
        ]
