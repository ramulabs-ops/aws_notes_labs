window.awsCliDataChunk = {
  "lambda": {
    "label": "Lambda",
    "actions": {
      "add-layer-version-permission": {
        "options": [
          "--layer-name",
          "--version-number",
          "--statement-id",
          "--action",
          "--principal",
          "--organization-id",
          "--revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda add-layer-version-permission --layer-name my-layer --statement-id xaccount --action lambda:GetLayerVersion --principal 123456789012 --version-number 1"
        ]
      },
      "add-permission": {
        "options": [
          "--function-name",
          "--statement-id",
          "--action",
          "--principal",
          "--source-arn",
          "--source-account",
          "--event-source-token",
          "--qualifier",
          "--revision-id",
          "--principal-org-id",
          "--function-url-auth-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda add-permission --function-name my-function --action lambda:InvokeFunction --statement-id sns --principal sns.amazonaws.com"
        ]
      },
      "create-alias": {
        "options": [
          "--function-name",
          "--name",
          "--function-version",
          "--description",
          "--routing-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda create-alias --function-name my-function --description \"alias for live version of function\" --function-version 1 --name LIVE"
        ]
      },
      "create-code-signing-config": {
        "options": [
          "--description",
          "--allowed-publishers",
          "--code-signing-policies",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-event-source-mapping": {
        "options": [
          "--event-source-arn",
          "--function-name",
          "--enabled",
          "--batch-size",
          "--filter-criteria",
          "--maximum-batching-window-in-seconds",
          "--parallelization-factor",
          "--starting-position",
          "--starting-position-timestamp",
          "--destination-config",
          "--maximum-record-age-in-seconds",
          "--bisect-batch-on-function-error",
          "--maximum-retry-attempts",
          "--tags",
          "--tumbling-window-in-seconds",
          "--topics",
          "--queues",
          "--source-access-configurations",
          "--self-managed-event-source",
          "--function-response-types",
          "--amazon-managed-kafka-event-source-config",
          "--self-managed-kafka-event-source-config",
          "--scaling-config",
          "--document-db-event-source-config",
          "--kms-key-arn",
          "--metrics-config",
          "--provisioned-poller-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda create-event-source-mapping --function-name my-function --batch-size 5 --event-source-arn arn:aws:sqs:us-west-2:123456789012:mySQSqueue"
        ]
      },
      "create-function": {
        "options": [
          "--function-name",
          "--runtime",
          "--role",
          "--handler",
          "--code",
          "--description",
          "--timeout",
          "--memory-size",
          "--publish",
          "--vpc-config",
          "--package-type",
          "--dead-letter-config",
          "--environment",
          "--kms-key-arn",
          "--tracing-config",
          "--tags",
          "--layers",
          "--file-system-configs",
          "--image-config",
          "--code-signing-config-arn",
          "--architectures",
          "--ephemeral-storage",
          "--snap-start",
          "--logging-config",
          "--zip-file",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda create-function --function-name my-function --runtime nodejs18.x --zip-file fileb://my-function.zip --handler my-function.handler --role arn:aws:iam::123456789012:role/service-role/MyTestFunction-role-tges6bf4"
        ]
      },
      "create-function-url-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--auth-type",
          "--cors",
          "--invoke-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-alias": {
        "options": [
          "--function-name",
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-alias --function-name my-function --name LIVE"
        ]
      },
      "delete-code-signing-config": {
        "options": [
          "--code-signing-config-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-event-source-mapping": {
        "options": [
          "--uuid",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-event-source-mapping --uuid a1b2c3d4-5678-90ab-cdef-11111EXAMPLE"
        ]
      },
      "delete-function": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-function --function-name my-function",
          "aws lambda delete-function --function-name arn:aws:lambda:us-west-2:123456789012:function:my-function",
          "aws lambda delete-function --function-name 123456789012:function:my-function"
        ]
      },
      "delete-function-code-signing-config": {
        "options": [
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-function-concurrency": {
        "options": [
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-function-concurrency --function-name my-function"
        ]
      },
      "delete-function-event-invoke-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-function-event-invoke-config --function-name my-function:GREEN"
        ]
      },
      "delete-function-url-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-layer-version": {
        "options": [
          "--layer-name",
          "--version-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-layer-version --layer-name my-layer --version-number 2"
        ]
      },
      "delete-provisioned-concurrency-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda delete-provisioned-concurrency-config --function-name my-function --qualifier GREEN"
        ]
      },
      "get-account-settings": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-account-settings"
        ]
      },
      "get-alias": {
        "options": [
          "--function-name",
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-alias --function-name my-function --name LIVE"
        ]
      },
      "get-code-signing-config": {
        "options": [
          "--code-signing-config-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-event-source-mapping": {
        "options": [
          "--uuid",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-event-source-mapping --uuid \"a1b2c3d4-5678-90ab-cdef-11111EXAMPLE\""
        ]
      },
      "get-function": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-function --function-name my-function"
        ]
      },
      "get-function-code-signing-config": {
        "options": [
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-function-concurrency": {
        "options": [
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-function-concurrency --function-name my-function"
        ]
      },
      "get-function-configuration": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-function-configuration --function-name my-function:2"
        ]
      },
      "get-function-event-invoke-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-function-event-invoke-config --function-name my-function:BLUE"
        ]
      },
      "get-function-recursion-config": {
        "options": [
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-function-url-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-layer-version": {
        "options": [
          "--layer-name",
          "--version-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-layer-version --layer-name my-layer --version-number 1"
        ]
      },
      "get-layer-version-by-arn": {
        "options": [
          "--arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-layer-version-by-arn --arn \"arn:aws:lambda:us-west-2:123456789012:layer:AWSLambda-Python311-SciPy1x:2\""
        ]
      },
      "get-layer-version-policy": {
        "options": [
          "--layer-name",
          "--version-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-layer-version-policy --layer-name my-layer --version-number 1"
        ]
      },
      "get-policy": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-policy --function-name my-function"
        ]
      },
      "get-provisioned-concurrency-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda get-provisioned-concurrency-config --function-name my-function --qualifier BLUE"
        ]
      },
      "get-runtime-management-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "invoke": {
        "options": [
          "--function-name",
          "--invocation-type",
          "--log-type",
          "--client-context",
          "--payload",
          "--qualifier"
        ],
        "examples": [
          "aws lambda invoke --function-name my-function --cli-binary-format raw-in-base64-out --payload '{ \"name\": \"Bob\" }'",
          "aws lambda invoke --function-name my-function --invocation-type Event --cli-binary-format raw-in-base64-out --payload '{ \"name\": \"Bob\" }'"
        ]
      },
      "list-aliases": {
        "options": [
          "--function-name",
          "--function-version",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-aliases --function-name my-function"
        ]
      },
      "list-code-signing-configs": {
        "options": [
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-event-source-mappings": {
        "options": [
          "--event-source-arn",
          "--function-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-event-source-mappings --function-name my-function"
        ]
      },
      "list-function-event-invoke-configs": {
        "options": [
          "--function-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-function-event-invoke-configs --function-name my-function"
        ]
      },
      "list-function-url-configs": {
        "options": [
          "--function-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-functions": {
        "options": [
          "--master-region",
          "--function-version",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-functions"
        ]
      },
      "list-functions-by-code-signing-config": {
        "options": [
          "--code-signing-config-arn",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-layer-versions": {
        "options": [
          "--compatible-runtime",
          "--layer-name",
          "--max-items",
          "--compatible-architecture",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-layer-versions --layer-name my-layer"
        ]
      },
      "list-layers": {
        "options": [
          "--compatible-runtime",
          "--max-items",
          "--compatible-architecture",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-layers --compatible-runtime python3.11"
        ]
      },
      "list-provisioned-concurrency-configs": {
        "options": [
          "--function-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-provisioned-concurrency-configs --function-name my-function"
        ]
      },
      "list-tags": {
        "options": [
          "--resource",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-tags --resource arn:aws:lambda:us-west-2:123456789012:function:my-function"
        ]
      },
      "list-versions-by-function": {
        "options": [
          "--function-name",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda list-versions-by-function --function-name my-function"
        ]
      },
      "publish-layer-version": {
        "options": [
          "--layer-name",
          "--description",
          "--content",
          "--compatible-runtimes",
          "--license-info",
          "--compatible-architectures",
          "--zip-file",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda publish-layer-version --layer-name my-layer --description \"My Python layer\" --license-info \"MIT\" --content S3Bucket=lambda-layers-us-west-2-123456789012,S3Key=layer.zip --compatible-runtimes python3.10 python3.11"
        ]
      },
      "publish-version": {
        "options": [
          "--function-name",
          "--code-sha256",
          "--description",
          "--revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda publish-version --function-name my-function"
        ]
      },
      "put-function-code-signing-config": {
        "options": [
          "--code-signing-config-arn",
          "--function-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-function-concurrency": {
        "options": [
          "--function-name",
          "--reserved-concurrent-executions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda put-function-concurrency --function-name my-function --reserved-concurrent-executions 100"
        ]
      },
      "put-function-event-invoke-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--maximum-retry-attempts",
          "--maximum-event-age-in-seconds",
          "--destination-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda put-function-event-invoke-config --function-name my-function --maximum-event-age-in-seconds 3600 --maximum-retry-attempts 0"
        ]
      },
      "put-function-recursion-config": {
        "options": [
          "--function-name",
          "--recursive-loop",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-provisioned-concurrency-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--provisioned-concurrent-executions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda put-provisioned-concurrency-config --function-name my-function --qualifier BLUE --provisioned-concurrent-executions 100"
        ]
      },
      "put-runtime-management-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--update-runtime-on",
          "--runtime-version-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "remove-layer-version-permission": {
        "options": [
          "--layer-name",
          "--version-number",
          "--statement-id",
          "--revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda remove-layer-version-permission --layer-name my-layer --statement-id xaccount --version-number 1"
        ]
      },
      "remove-permission": {
        "options": [
          "--function-name",
          "--statement-id",
          "--qualifier",
          "--revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda remove-permission --function-name my-function --statement-id sns"
        ]
      },
      "tag-resource": {
        "options": [
          "--resource",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda tag-resource --resource arn:aws:lambda:us-west-2:123456789012:function:my-function --tags \"DEPARTMENT=Department A\""
        ]
      },
      "untag-resource": {
        "options": [
          "--resource",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda untag-resource --resource arn:aws:lambda:us-west-2:123456789012:function:my-function --tag-keys DEPARTMENT"
        ]
      },
      "update-alias": {
        "options": [
          "--function-name",
          "--name",
          "--function-version",
          "--description",
          "--routing-config",
          "--revision-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda update-alias --function-name my-function --function-version 3 --name LIVE"
        ]
      },
      "update-code-signing-config": {
        "options": [
          "--code-signing-config-arn",
          "--description",
          "--allowed-publishers",
          "--code-signing-policies",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-event-source-mapping": {
        "options": [
          "--uuid",
          "--function-name",
          "--enabled",
          "--batch-size",
          "--filter-criteria",
          "--maximum-batching-window-in-seconds",
          "--destination-config",
          "--maximum-record-age-in-seconds",
          "--bisect-batch-on-function-error",
          "--maximum-retry-attempts",
          "--parallelization-factor",
          "--source-access-configurations",
          "--tumbling-window-in-seconds",
          "--function-response-types",
          "--scaling-config",
          "--document-db-event-source-config",
          "--kms-key-arn",
          "--metrics-config",
          "--provisioned-poller-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda update-event-source-mapping --uuid \"a1b2c3d4-5678-90ab-cdef-11111EXAMPLE\" --batch-size 8"
        ]
      },
      "update-function-code": {
        "options": [
          "--function-name",
          "--zip-file",
          "--s3-bucket",
          "--s3-key",
          "--s3-object-version",
          "--image-uri",
          "--publish",
          "--dry-run",
          "--revision-id",
          "--architectures",
          "--source-kms-key-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda update-function-code --function-name my-function --zip-file fileb://my-function.zip"
        ]
      },
      "update-function-configuration": {
        "options": [
          "--function-name",
          "--role",
          "--handler",
          "--description",
          "--timeout",
          "--memory-size",
          "--vpc-config",
          "--environment",
          "--runtime",
          "--dead-letter-config",
          "--kms-key-arn",
          "--tracing-config",
          "--revision-id",
          "--layers",
          "--file-system-configs",
          "--image-config",
          "--ephemeral-storage",
          "--snap-start",
          "--logging-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda update-function-configuration --function-name my-function --memory-size 256"
        ]
      },
      "update-function-event-invoke-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--maximum-retry-attempts",
          "--maximum-event-age-in-seconds",
          "--destination-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws lambda update-function-event-invoke-config --function-name my-function --destination-config '{\"OnFailure\":{\"Destination\": \"arn:aws:sqs:us-east-2:123456789012:destination\"}}'"
        ]
      },
      "update-function-url-config": {
        "options": [
          "--function-name",
          "--qualifier",
          "--auth-type",
          "--cors",
          "--invoke-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "wait": {
        "options": [],
        "examples": []
      },
      "wizard": {
        "options": [],
        "examples": []
      }
    }
  }
};
