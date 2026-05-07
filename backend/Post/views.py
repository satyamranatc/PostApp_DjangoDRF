from rest_framework.decorators import api_view
from rest_framework.response import Response

from . models import PostModel
from .serializers import PostSerializer

@api_view(['GET'])
def getAll(request):
    allData = PostSerializer(PostModel.objects.all(), many=True).data
    return Response(allData)

@api_view(['POST'])
def create(request):
    newPost = PostSerializer(data = request.data)
    if newPost.is_valid():
        newPost.save()
    else:
        return Response(newPost.errors)
    return Response({
        'message': 'success'
    })
    

