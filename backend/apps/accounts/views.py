"""
API Views for User Shard Lookup, Shipping Address, and Account Balance.
"""

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import ShardBlock, UserShippingAddress
from .serializers import ShardBlockSerializer, UserShippingAddressSerializer
from httpe_core.routers import compute_shard_database, set_current_shard_key


class ShardLookupView(APIView):
    """
    Looks up the physical shard partition, server node, and data block for a given email/key.
    """
    def get(self, request):
        key = request.query_params.get('key', 'derindaja5@gmail.com')
        db_shard = compute_shard_database(key)
        set_current_shard_key(key)
        
        node_names = {
            'shard_01': 'Shard-Node-01 (Frankfurt)',
            'shard_02': 'Shard-Node-02 (Dublin)',
            'shard_03': 'Shard-Node-03 (Amsterdam)',
            'shard_04': 'Shard-Node-04 (Zurich)',
        }
        
        # Query target shard
        block = ShardBlock.objects.using(db_shard).filter(shard_key=key).first()
        
        if not block:
            # Fallback to master/default if not yet populated
            block = ShardBlock.objects.filter(shard_key=key).first()

        data = {
            'shardKey': key,
            'targetDatabase': db_shard,
            'serverNode': node_names.get(db_shard, 'Shard-Node-01 (Frankfurt)'),
            'shardBlock': ShardBlockSerializer(block).data if block else None,
        }
        return Response(data, status=status.HTTP_200_OK)


class ShardBlockListView(APIView):
    """
    Returns all active shard blocks across cluster shards for architecture inspection.
    """
    def get(self, request):
        blocks = ShardBlock.objects.all()
        serializer = ShardBlockSerializer(blocks, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class UserShippingAddressView(APIView):
    """
    Retrieves or updates user shipping information.
    """
    def get(self, request):
        email = request.query_params.get('email', 'derindaja5@gmail.com')
        profile, _ = UserShippingAddress.objects.get_or_create(email=email)
        serializer = UserShippingAddressSerializer(profile)
        return Response(serializer.data)

    def post(self, request):
        email = request.data.get('email', 'derindaja5@gmail.com')
        profile, _ = UserShippingAddress.objects.get_or_create(email=email)
        serializer = UserShippingAddressSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
