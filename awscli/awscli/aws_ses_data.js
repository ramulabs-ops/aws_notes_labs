window.awsCliDataChunk = {
  "ses": {
    "label": "Ses",
    "actions": {
      "clone-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--original-rule-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-configuration-set": {
        "options": [
          "--configuration-set",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-configuration-set-event-destination": {
        "options": [
          "--configuration-set-name",
          "--event-destination",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-configuration-set-tracking-options": {
        "options": [
          "--configuration-set-name",
          "--tracking-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-custom-verification-email-template": {
        "options": [
          "--template-name",
          "--from-email-address",
          "--template-subject",
          "--template-content",
          "--success-redirection-url",
          "--failure-redirection-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-receipt-filter": {
        "options": [
          "--filter",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-receipt-rule": {
        "options": [
          "--rule-set-name",
          "--after",
          "--rule",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-template": {
        "options": [
          "--template",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-configuration-set": {
        "options": [
          "--configuration-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-configuration-set-event-destination": {
        "options": [
          "--configuration-set-name",
          "--event-destination-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-configuration-set-tracking-options": {
        "options": [
          "--configuration-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-custom-verification-email-template": {
        "options": [
          "--template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-identity": {
        "options": [
          "--identity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses delete-identity --identity user@example.com"
        ]
      },
      "delete-identity-policy": {
        "options": [
          "--identity",
          "--policy-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-receipt-filter": {
        "options": [
          "--filter-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-receipt-rule": {
        "options": [
          "--rule-set-name",
          "--rule-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-template": {
        "options": [
          "--template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-active-receipt-rule-set": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-configuration-set": {
        "options": [
          "--configuration-set-name",
          "--configuration-set-attribute-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-receipt-rule": {
        "options": [
          "--rule-set-name",
          "--rule-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-account-sending-enabled": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-custom-verification-email-template": {
        "options": [
          "--template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-identity-dkim-attributes": {
        "options": [
          "--identities",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses get-identity-dkim-attributes --identities \"example.com\" \"user@example.com\""
        ]
      },
      "get-identity-mail-from-domain-attributes": {
        "options": [
          "--identities",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-identity-notification-attributes": {
        "options": [
          "--identities",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses get-identity-notification-attributes --identities \"user1@example.com\" \"user2@example.com\""
        ]
      },
      "get-identity-policies": {
        "options": [
          "--identity",
          "--policy-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-identity-verification-attributes": {
        "options": [
          "--identities",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses get-identity-verification-attributes --identities \"user1@example.com\" \"user2@example.com\""
        ]
      },
      "get-send-quota": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses get-send-quota"
        ]
      },
      "get-send-statistics": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses get-send-statistics"
        ]
      },
      "get-template": {
        "options": [
          "--template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-configuration-sets": {
        "options": [
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-custom-verification-email-templates": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-identities": {
        "options": [
          "--identity-type",
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses list-identities"
        ]
      },
      "list-identity-policies": {
        "options": [
          "--identity",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-receipt-filters": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-receipt-rule-sets": {
        "options": [
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-templates": {
        "options": [
          "--max-items",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-configuration-set-delivery-options": {
        "options": [
          "--configuration-set-name",
          "--delivery-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-identity-policy": {
        "options": [
          "--identity",
          "--policy-name",
          "--policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "reorder-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--rule-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "send-bounce": {
        "options": [
          "--original-message-id",
          "--bounce-sender",
          "--explanation",
          "--message-dsn",
          "--bounced-recipient-info-list",
          "--bounce-sender-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "send-bulk-templated-email": {
        "options": [
          "--source",
          "--source-arn",
          "--reply-to-addresses",
          "--return-path",
          "--return-path-arn",
          "--configuration-set-name",
          "--default-tags",
          "--template",
          "--template-arn",
          "--default-template-data",
          "--destinations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "send-custom-verification-email": {
        "options": [
          "--email-address",
          "--template-name",
          "--configuration-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "send-email": {
        "options": [
          "--destination",
          "--message",
          "--reply-to-addresses",
          "--return-path",
          "--source-arn",
          "--return-path-arn",
          "--tags",
          "--configuration-set-name",
          "--from",
          "--to",
          "--cc",
          "--bcc",
          "--subject",
          "--text",
          "--html",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses send-email --from sender@example.com --destination file://destination.json --message file://message.json"
        ]
      },
      "send-raw-email": {
        "options": [
          "--source",
          "--destinations",
          "--raw-message",
          "--from-arn",
          "--source-arn",
          "--return-path-arn",
          "--tags",
          "--configuration-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses send-raw-email --cli-binary-format raw-in-base64-out --raw-message file://message.json"
        ]
      },
      "send-templated-email": {
        "options": [
          "--source",
          "--destination",
          "--reply-to-addresses",
          "--return-path",
          "--source-arn",
          "--return-path-arn",
          "--tags",
          "--configuration-set-name",
          "--template",
          "--template-arn",
          "--template-data",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "set-active-receipt-rule-set": {
        "options": [
          "--rule-set-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "set-identity-dkim-enabled": {
        "options": [
          "--identity",
          "--dkim-enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses set-identity-dkim-enabled --identity user@example.com --no-dkim-enabled"
        ]
      },
      "set-identity-feedback-forwarding-enabled": {
        "options": [
          "--identity",
          "--forwarding-enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses set-identity-feedback-forwarding-enabled --identity user@example.com --forwarding-enabled"
        ]
      },
      "set-identity-headers-in-notifications-enabled": {
        "options": [
          "--identity",
          "--notification-type",
          "--enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "set-identity-mail-from-domain": {
        "options": [
          "--identity",
          "--mail-from-domain",
          "--behavior-on-mx-failure",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "set-identity-notification-topic": {
        "options": [
          "--identity",
          "--notification-type",
          "--sns-topic",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses set-identity-notification-topic --identity user@example.com --notification-type Bounce --sns-topic arn:aws:sns:us-east-1:EXAMPLE65304:MyTopic"
        ]
      },
      "set-receipt-rule-position": {
        "options": [
          "--rule-set-name",
          "--rule-name",
          "--after",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "test-render-template": {
        "options": [
          "--template-name",
          "--template-data",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-account-sending-enabled": {
        "options": [
          "--enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-configuration-set-event-destination": {
        "options": [
          "--configuration-set-name",
          "--event-destination",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-configuration-set-reputation-metrics-enabled": {
        "options": [
          "--configuration-set-name",
          "--enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-configuration-set-sending-enabled": {
        "options": [
          "--configuration-set-name",
          "--enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-configuration-set-tracking-options": {
        "options": [
          "--configuration-set-name",
          "--tracking-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-custom-verification-email-template": {
        "options": [
          "--template-name",
          "--from-email-address",
          "--template-subject",
          "--template-content",
          "--success-redirection-url",
          "--failure-redirection-url",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-receipt-rule": {
        "options": [
          "--rule-set-name",
          "--rule",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "update-template": {
        "options": [
          "--template",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "verify-domain-dkim": {
        "options": [
          "--domain",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses verify-domain-dkim --domain example.com"
        ]
      },
      "verify-domain-identity": {
        "options": [
          "--domain",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses verify-domain-identity --domain example.com"
        ]
      },
      "verify-email-identity": {
        "options": [
          "--email-address",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ses verify-email-identity --email-address user@example.com"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      }
    }
  }
};
