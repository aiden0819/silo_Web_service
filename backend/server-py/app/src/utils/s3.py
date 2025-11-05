import os
import boto3
from dotenv import load_dotenv

load_dotenv()

BUCKET_NAME = os.getenv("S3_BUCKET_NAME", "your-default-s3-bucket") # TODO: Change default bucket name

def get_s3_client():
    return boto3.client("s3")
