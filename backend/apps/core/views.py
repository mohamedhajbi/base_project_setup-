from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Item
from .serializers import ItemSerializer


@api_view(["GET"])
def health_check(request):
    """Simple liveness probe — GET /api/health/"""
    return Response({"status": "ok"})


class ItemViewSet(viewsets.ModelViewSet):
    """
    CRUD endpoints for Item.
    GET    /api/items/          → list
    POST   /api/items/          → create
    GET    /api/items/<id>/     → retrieve
    PUT    /api/items/<id>/     → update
    PATCH  /api/items/<id>/     → partial update
    DELETE /api/items/<id>/     → destroy
    """
    queryset = Item.objects.all()
    serializer_class = ItemSerializer
