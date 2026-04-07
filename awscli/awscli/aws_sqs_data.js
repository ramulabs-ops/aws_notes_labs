window.awsCliDataChunk = {
  "sqs": {
    "label": "Sqs",
    "actions": {
      "add-permission": {
        "options": [
          "--queue-url",
          "--label",
          "--aws-account-ids",
          "--actions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs add-permission --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --label SendMessagesFromMyQueue --aws-account-ids 12345EXAMPLE --actions SendMessage"
        ]
      },
      "cancel-message-move-task": {
        "options": [
          "--task-handle",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs cancel-message-move-task --task-handle AQEB6nR4...HzlvZQ=="
        ]
      },
      "change-message-visibility": {
        "options": [
          "--queue-url",
          "--receipt-handle",
          "--visibility-timeout",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs change-message-visibility --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --receipt-handle AQEBTpyI...t6HyQg== --visibility-timeout 36000"
        ]
      },
      "change-message-visibility-batch": {
        "options": [
          "--queue-url",
          "--entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs change-message-visibility-batch --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --entries file://change-message-visibility-batch.json"
        ]
      },
      "create-queue": {
        "options": [
          "--queue-name",
          "--attributes",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs create-queue --queue-name MyQueue --attributes file://create-queue.json"
        ]
      },
      "delete-message": {
        "options": [
          "--queue-url",
          "--receipt-handle",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs delete-message --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --receipt-handle AQEBRXTo...q2doVA=="
        ]
      },
      "delete-message-batch": {
        "options": [
          "--queue-url",
          "--entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs delete-message-batch --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --entries file://delete-message-batch.json"
        ]
      },
      "delete-queue": {
        "options": [
          "--queue-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs delete-queue --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyNewerQueue"
        ]
      },
      "get-queue-attributes": {
        "options": [
          "--queue-url",
          "--attribute-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs get-queue-attributes --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --attribute-names All",
          "aws sqs get-queue-attributes --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyNewQueue --attribute-names MaximumMessageSize VisibilityTimeout"
        ]
      },
      "get-queue-url": {
        "options": [
          "--queue-name",
          "--queue-owner-aws-account-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs get-queue-url --queue-name MyQueue"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-dead-letter-source-queues": {
        "options": [
          "--queue-url",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs list-dead-letter-source-queues --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyDeadLetterQueue"
        ]
      },
      "list-message-move-tasks": {
        "options": [
          "--source-arn",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs list-message-move-tasks --source-arn arn:aws:sqs:us-west-2:80398EXAMPLE:MyQueue --max-results 2"
        ]
      },
      "list-queue-tags": {
        "options": [
          "--queue-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs list-queue-tags --queue-url https://sqs.us-west-2.amazonaws.com/123456789012/MyQueue"
        ]
      },
      "list-queues": {
        "options": [
          "--queue-name-prefix",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs list-queues",
          "aws sqs list-queues --queue-name-prefix My"
        ]
      },
      "purge-queue": {
        "options": [
          "--queue-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs purge-queue --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyNewQueue"
        ]
      },
      "receive-message": {
        "options": [
          "--queue-url",
          "--attribute-names",
          "--message-system-attribute-names",
          "--message-attribute-names",
          "--max-number-of-messages",
          "--visibility-timeout",
          "--wait-time-seconds",
          "--receive-request-attempt-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs receive-message --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --attribute-names All --message-attribute-names All --max-number-of-messages 10",
          "aws sqs receive-message --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --attribute-names SenderId SentTimestamp --message-attribute-names PostalCode"
        ]
      },
      "remove-permission": {
        "options": [
          "--queue-url",
          "--label",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs remove-permission --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --label SendMessagesFromMyQueue"
        ]
      },
      "send-message": {
        "options": [
          "--queue-url",
          "--message-body",
          "--delay-seconds",
          "--message-attributes",
          "--message-system-attributes",
          "--message-deduplication-id",
          "--message-group-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs send-message --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --message-body \"Information about the largest city in Any Region.\" --delay-seconds 10 --message-attributes file://send-message.json"
        ]
      },
      "send-message-batch": {
        "options": [
          "--queue-url",
          "--entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs send-message-batch --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyQueue --entries file://send-message-batch.json"
        ]
      },
      "set-queue-attributes": {
        "options": [
          "--queue-url",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs set-queue-attributes --queue-url https://sqs.us-east-1.amazonaws.com/80398EXAMPLE/MyNewQueue --attributes file://set-queue-attributes.json"
        ]
      },
      "start-message-move-task": {
        "options": [
          "--source-arn",
          "--destination-arn",
          "--max-number-of-messages-per-second",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs start-message-move-task --source-arn arn:aws:sqs:us-west-2:80398EXAMPLE:MyQueue",
          "aws sqs start-message-move-task --source-arn arn:aws:sqs:us-west-2:80398EXAMPLE:MyQueue1 --destination-arn arn:aws:sqs:us-west-2:80398EXAMPLE:MyQueue2 --max-number-of-messages-per-second 50"
        ]
      },
      "tag-queue": {
        "options": [
          "--queue-url",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs tag-queue --queue-url https://sqs.us-west-2.amazonaws.com/123456789012/MyQueue --tags Priority=Highest"
        ]
      },
      "untag-queue": {
        "options": [
          "--queue-url",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sqs untag-queue --queue-url https://sqs.us-west-2.amazonaws.com/123456789012/MyQueue --tag-keys \"Priority\""
        ]
      }
    }
  }
};
