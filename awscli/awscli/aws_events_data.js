window.awsCliDataChunk = {
  "events": {
    "label": "Events",
    "actions": {
      "activate-event-source": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "cancel-replay": {
        "options": [
          "--replay-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-api-destination": {
        "options": [
          "--name",
          "--description",
          "--connection-arn",
          "--invocation-endpoint",
          "--http-method",
          "--invocation-rate-limit-per-second",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-archive": {
        "options": [
          "--archive-name",
          "--event-source-arn",
          "--description",
          "--event-pattern",
          "--retention-days",
          "--kms-key-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-connection": {
        "options": [
          "--name",
          "--description",
          "--authorization-type",
          "--auth-parameters",
          "--invocation-connectivity-parameters",
          "--kms-key-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-endpoint": {
        "options": [
          "--name",
          "--description",
          "--routing-config",
          "--replication-config",
          "--event-buses",
          "--role-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-event-bus": {
        "options": [
          "--name",
          "--event-source-name",
          "--description",
          "--kms-key-identifier",
          "--dead-letter-config",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-partner-event-source": {
        "options": [
          "--name",
          "--account",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deactivate-event-source": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deauthorize-connection": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-api-destination": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-archive": {
        "options": [
          "--archive-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-connection": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-endpoint": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-event-bus": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-partner-event-source": {
        "options": [
          "--name",
          "--account",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-rule": {
        "options": [
          "--name",
          "--event-bus-name",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events delete-rule --name \"EC2InstanceStateChanges\""
        ]
      },
      "describe-api-destination": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-archive": {
        "options": [
          "--archive-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-connection": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-endpoint": {
        "options": [
          "--name",
          "--home-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-event-bus": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-event-source": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-partner-event-source": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-replay": {
        "options": [
          "--replay-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-rule": {
        "options": [
          "--name",
          "--event-bus-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events describe-rule --name \"DailyLambdaFunction\""
        ]
      },
      "disable-rule": {
        "options": [
          "--name",
          "--event-bus-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events disable-rule --name \"DailyLambdaFunction\""
        ]
      },
      "enable-rule": {
        "options": [
          "--name",
          "--event-bus-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events enable-rule --name \"DailyLambdaFunction\""
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-api-destinations": {
        "options": [
          "--name-prefix",
          "--connection-arn",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-archives": {
        "options": [
          "--name-prefix",
          "--event-source-arn",
          "--state",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-connections": {
        "options": [
          "--name-prefix",
          "--connection-state",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-endpoints": {
        "options": [
          "--name-prefix",
          "--home-region",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-event-buses": {
        "options": [
          "--name-prefix",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-event-sources": {
        "options": [
          "--name-prefix",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-partner-event-source-accounts": {
        "options": [
          "--event-source-name",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-partner-event-sources": {
        "options": [
          "--name-prefix",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-replays": {
        "options": [
          "--name-prefix",
          "--state",
          "--event-source-arn",
          "--next-token",
          "--limit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-rule-names-by-target": {
        "options": [
          "--target-arn",
          "--event-bus-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events list-rule-names-by-target --target-arn \"arn:aws:lambda:us-east-1:123456789012:function:MyFunctionName\""
        ]
      },
      "list-rules": {
        "options": [
          "--name-prefix",
          "--event-bus-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events list-rules",
          "aws events list-rules --name-prefix \"Daily\""
        ]
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-targets-by-rule": {
        "options": [
          "--rule",
          "--event-bus-name",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events list-targets-by-rule --rule \"DailyLambdaFunction\""
        ]
      },
      "put-events": {
        "options": [
          "--entries",
          "--endpoint-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events put-events --entries file://putevents.json"
        ]
      },
      "put-partner-events": {
        "options": [
          "--entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-permission": {
        "options": [
          "--event-bus-name",
          "--action",
          "--principal",
          "--statement-id",
          "--condition",
          "--policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-rule": {
        "options": [
          "--name",
          "--schedule-expression",
          "--event-pattern",
          "--state",
          "--description",
          "--role-arn",
          "--tags",
          "--event-bus-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events put-rule --name \"DailyLambdaFunction\" --schedule-expression \"cron(0 9 * * ? *)\"",
          "aws events put-rule --name \"EC2InstanceStateChanges\" --event-pattern \"{ \"source \":[ \"aws.ec2 \"], \"detail-type \":[ \"EC2 Instance State-change Notification \"]}\" --role-arn \"arn:aws:iam::123456789012:role/MyRoleForThisRule\"",
          "aws events put-rule --name \"EC2InstanceStateChangeStopOrTerminate\" --event-pattern \"{ \"source \":[ \"aws.ec2 \"], \"detail-type \":[ \"EC2 Instance State-change Notification \"], \"detail \":{ \"state \":[ \"stopped \", \"terminated \"]}}\" --role-arn \"arn:aws:iam::123456789012:role/MyRoleForThisRule\""
        ]
      },
      "put-targets": {
        "options": [
          "--rule",
          "--event-bus-name",
          "--targets",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events put-targets --rule DailyLambdaFunction --targets \"Id\"=\"1\",\"Arn\"=\"arn:aws:lambda:us-east-1:123456789012:function:MyFunctionName\"",
          "aws events put-targets --rule EC2InstanceStateChanges --targets \"Id\"=\"1\",\"Arn\"=\"arn:aws:kinesis:us-east-1:123456789012:stream/MyStream\",\"RoleArn\"=\"arn:aws:iam::123456789012:role/MyRoleForThisRule\"",
          "aws events put-targets --rule DailyLambdaFunction --targets \"Id\"=\"Target1\",\"Arn\"=\"arn:aws:kinesis:us-east-1:379642911888:stream/MyStream1\",\"RoleArn\"=\"arn:aws:iam::379642911888:role/ MyRoleToAccessLambda\" \"Id\"=\"Target2\",\" Arn\"=\"arn:aws:kinesis:us-east-1:379642911888:stream/MyStream2\",\"RoleArn\"=\"arn:aws:iam::379642911888:role/MyRoleToAccessLambda\""
        ]
      },
      "remove-permission": {
        "options": [
          "--statement-id",
          "--remove-all-permissions",
          "--event-bus-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "remove-targets": {
        "options": [
          "--rule",
          "--event-bus-name",
          "--ids",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events remove-targets --rule \"DailyLambdaFunction\" --ids \"Target1\""
        ]
      },
      "start-replay": {
        "options": [
          "--replay-name",
          "--description",
          "--event-source-arn",
          "--event-start-time",
          "--event-end-time",
          "--destination",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "tag-resource": {
        "options": [
          "--resource-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "test-event-pattern": {
        "options": [
          "--event-pattern",
          "--event",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws events test-event-pattern --event-pattern \"{ \"source \":[ \"com.mycompany.myapp \"]}\" --event \"{ \"id \": \"1 \", \"source \": \"com.mycompany.myapp \", \"detail-type \": \"myDetailType \", \"account \": \"123456789012 \", \"region \": \"us-east-1 \", \"time \": \"2017-04-11T20:11:04Z \"}\""
        ]
      },
      "untag-resource": {
        "options": [
          "--resource-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-api-destination": {
        "options": [
          "--name",
          "--description",
          "--connection-arn",
          "--invocation-endpoint",
          "--http-method",
          "--invocation-rate-limit-per-second",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-archive": {
        "options": [
          "--archive-name",
          "--description",
          "--event-pattern",
          "--retention-days",
          "--kms-key-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-connection": {
        "options": [
          "--name",
          "--description",
          "--authorization-type",
          "--auth-parameters",
          "--invocation-connectivity-parameters",
          "--kms-key-identifier",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-endpoint": {
        "options": [
          "--name",
          "--description",
          "--routing-config",
          "--replication-config",
          "--event-buses",
          "--role-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-event-bus": {
        "options": [
          "--name",
          "--kms-key-identifier",
          "--description",
          "--dead-letter-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "wizard": {
        "options": [],
        "examples": []
      }
    }
  }
};
