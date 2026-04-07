window.awsCliDataChunk = {
  "sns": {
    "label": "Sns",
    "actions": {
      "add-permission": {
        "options": [
          "--topic-arn",
          "--label",
          "--aws-account-id",
          "--action-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns add-permission --topic-arn arn:aws:sns:us-west-2:123456789012:MyTopic --label Publish-Permission --aws-account-id 987654321098 --action-name Publish"
        ]
      },
      "check-if-phone-number-is-opted-out": {
        "options": [
          "--phone-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns check-if-phone-number-is-opted-out --phone-number +1555550100"
        ]
      },
      "confirm-subscription": {
        "options": [
          "--topic-arn",
          "--token",
          "--authenticate-on-unsubscribe",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns confirm-subscription --topic-arn arn:aws:sns:us-west-2:123456789012:my-topic --token 2336412f37fb687f5d51e6e241d7700ae02f7124d8268910b858cb4db727ceeb2474bb937929d3bdd7ce5d0cce19325d036bc858d3c217426bcafa9c501a2cace93b83f1dd3797627467553dc438a8c974119496fc3eff026eaa5d14472ded6f9a5c43aec62d83ef5f49109da7176391"
        ]
      },
      "create-platform-application": {
        "options": [
          "--name",
          "--platform",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns create-platform-application --name MyApplication --platform GCM --attributes PlatformCredential=EXAMPLEabcd12345jklm67890stuv12345bcdef"
        ]
      },
      "create-platform-endpoint": {
        "options": [
          "--platform-application-arn",
          "--token",
          "--custom-user-data",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns create-platform-endpoint --platform-application-arn arn:aws:sns:us-west-2:123456789012:app/GCM/MyApplication --token EXAMPLE12345..."
        ]
      },
      "create-sms-sandbox-phone-number": {
        "options": [
          "--phone-number",
          "--language-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-topic": {
        "options": [
          "--name",
          "--attributes",
          "--tags",
          "--data-protection-policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns create-topic --name my-topic"
        ]
      },
      "delete-endpoint": {
        "options": [
          "--endpoint-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns delete-endpoint --endpoint-arn arn:aws:sns:us-west-2:123456789012:endpoint/GCM/MyApplication/12345678-abcd-9012-efgh-345678901234"
        ]
      },
      "delete-platform-application": {
        "options": [
          "--platform-application-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns delete-platform-application --platform-application-arn arn:aws:sns:us-west-2:123456789012:app/ADM/MyApplication"
        ]
      },
      "delete-sms-sandbox-phone-number": {
        "options": [
          "--phone-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-topic": {
        "options": [
          "--topic-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns delete-topic --topic-arn \"arn:aws:sns:us-west-2:123456789012:my-topic\""
        ]
      },
      "get-data-protection-policy": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-endpoint-attributes": {
        "options": [
          "--endpoint-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns get-endpoint-attributes --endpoint-arn arn:aws:sns:us-west-2:123456789012:endpoint/GCM/MyApplication/12345678-abcd-9012-efgh-345678901234"
        ]
      },
      "get-platform-application-attributes": {
        "options": [
          "--platform-application-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns get-platform-application-attributes --platform-application-arn arn:aws:sns:us-west-2:123456789012:app/MPNS/MyApplication"
        ]
      },
      "get-sms-attributes": {
        "options": [
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns get-sms-attributes"
        ]
      },
      "get-sms-sandbox-account-status": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-subscription-attributes": {
        "options": [
          "--subscription-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns get-subscription-attributes --subscription-arn \"arn:aws:sns:us-west-2:123456789012:my-topic:8a21d249-4329-4871-acc6-7be709c6ea7f\""
        ]
      },
      "get-topic-attributes": {
        "options": [
          "--topic-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns get-topic-attributes --topic-arn \"arn:aws:sns:us-west-2:123456789012:my-topic\""
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-endpoints-by-platform-application": {
        "options": [
          "--platform-application-arn",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-endpoints-by-platform-application --platform-application-arn arn:aws:sns:us-west-2:123456789012:app/GCM/MyApplication"
        ]
      },
      "list-origination-numbers": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-phone-numbers-opted-out": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-phone-numbers-opted-out"
        ]
      },
      "list-platform-applications": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-platform-applications"
        ]
      },
      "list-sms-sandbox-phone-numbers": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-subscriptions": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-subscriptions"
        ]
      },
      "list-subscriptions-by-topic": {
        "options": [
          "--topic-arn",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-subscriptions-by-topic --topic-arn \"arn:aws:sns:us-west-2:123456789012:my-topic\""
        ]
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-tags-for-resource --resource-arn arn:aws:sns:us-west-2:123456789012:MyTopic"
        ]
      },
      "list-topics": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns list-topics"
        ]
      },
      "opt-in-phone-number": {
        "options": [
          "--phone-number",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns opt-in-phone-number --phone-number +15555550100"
        ]
      },
      "publish": {
        "options": [
          "--topic-arn",
          "--target-arn",
          "--phone-number",
          "--message",
          "--subject",
          "--message-structure",
          "--message-attributes",
          "--message-deduplication-id",
          "--message-group-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns publish --topic-arn \"arn:aws:sns:us-west-2:123456789012:my-topic\" --message file://message.txt",
          "aws sns publish --message \"Hello world!\" --phone-number +1-555-555-0100"
        ]
      },
      "publish-batch": {
        "options": [
          "--topic-arn",
          "--publish-batch-request-entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-data-protection-policy": {
        "options": [
          "--resource-arn",
          "--data-protection-policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns put-data-protection-policy --resource-arn arn:aws:sns:us-east-1:123456789012:mytopic --data-protection-policy \"{ \"Name \": \"data_protection_policy \", \"Description \": \"Example data protection policy \", \"Version \": \"2021-06-01 \", \"Statement \":[{ \"DataDirection \": \"Inbound \", \"Principal \":[ \"* \"], \"DataIdentifier \":[ \"arn:aws:dataprotection::aws:data-identifier/CreditCardNumber \"], \"Operation \":{ \"Deny \":{}}}]}\"",
          "aws sns put-data-protection-policy --resource-arn arn:aws:sns:us-west-2:123456789012:MyTopic --data-protection-policy file://policy.json"
        ]
      },
      "remove-permission": {
        "options": [
          "--topic-arn",
          "--label",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns remove-permission --topic-arn arn:aws:sns:us-west-2:123456789012:MyTopic --label Publish-Permission"
        ]
      },
      "set-endpoint-attributes": {
        "options": [
          "--endpoint-arn",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns set-endpoint-attributes --endpoint-arn arn:aws:sns:us-west-2:123456789012:endpoint/GCM/MyApplication/12345678-abcd-9012-efgh-345678901234 --attributes Enabled=false"
        ]
      },
      "set-platform-application-attributes": {
        "options": [
          "--platform-application-arn",
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns set-platform-application-attributes --platform-application-arn arn:aws:sns:us-west-2:123456789012:app/GCM/MyApplication --attributes EventDeliveryFailure=arn:aws:sns:us-west-2:123456789012:AnotherTopic"
        ]
      },
      "set-sms-attributes": {
        "options": [
          "--attributes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns set-sms-attributes --attributes DefaultSenderID=MyName"
        ]
      },
      "set-subscription-attributes": {
        "options": [
          "--subscription-arn",
          "--attribute-name",
          "--attribute-value",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns set-subscription-attributes --subscription-arn arn:aws:sns:us-east-1:123456789012:mytopic:f248de18-2cf6-578c-8592-b6f1eaa877dc --attribute-name RawMessageDelivery --attribute-value true",
          "aws sns set-subscription-attributes --subscription-arn arn:aws:sns:us-east-1:123456789012:mytopic:f248de18-2cf6-578c-8592-b6f1eaa877dc --attribute-name FilterPolicy --attribute-value \"{ \"anyMandatoryKey \": [ \"any \", \"of \", \"these \"] }\"",
          "aws sns set-subscription-attributes --subscription-arn arn:aws:sns:us-east-1:123456789012:mytopic:f248de18-2cf6-578c-8592-b6f1eaa877dc --attribute-name FilterPolicy --attribute-value \"{}\""
        ]
      },
      "set-topic-attributes": {
        "options": [
          "--topic-arn",
          "--attribute-name",
          "--attribute-value",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns set-topic-attributes --topic-arn arn:aws:sns:us-west-2:123456789012:MyTopic --attribute-name DisplayName --attribute-value MyTopicDisplayName"
        ]
      },
      "subscribe": {
        "options": [
          "--topic-arn",
          "--protocol",
          "--attributes",
          "--return-subscription-arn",
          "--notification-endpoint",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns subscribe --topic-arn arn:aws:sns:us-west-2:123456789012:my-topic --protocol email --notification-endpoint my-email@example.com"
        ]
      },
      "tag-resource": {
        "options": [
          "--resource-arn",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns tag-resource --resource-arn arn:aws:sns:us-west-2:123456789012:MyTopic --tags Key=Team,Value=Alpha"
        ]
      },
      "unsubscribe": {
        "options": [
          "--subscription-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns unsubscribe --subscription-arn arn:aws:sns:us-west-2:0123456789012:my-topic:8a21d249-4329-4871-acc6-7be709c6ea7f"
        ]
      },
      "untag-resource": {
        "options": [
          "--resource-arn",
          "--tag-keys",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sns untag-resource --resource-arn arn:aws:sns:us-west-2:123456789012:MyTopic --tag-keys Team"
        ]
      },
      "verify-sms-sandbox-phone-number": {
        "options": [
          "--phone-number",
          "--one-time-password",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      }
    }
  }
};
