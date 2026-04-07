window.awsCliDataChunk = {
  "ebs": {
    "label": "Ebs",
    "actions": {
      "complete-snapshot": {
        "options": [
          "--snapshot-id",
          "--changed-blocks-count",
          "--checksum",
          "--checksum-algorithm",
          "--checksum-aggregation-method",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-snapshot-block": {
        "options": [
          "--snapshot-id",
          "--block-index",
          "--block-token"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-changed-blocks": {
        "options": [
          "--first-snapshot-id",
          "--second-snapshot-id",
          "--next-token",
          "--max-results",
          "--starting-block-index",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-snapshot-blocks": {
        "options": [
          "--snapshot-id",
          "--next-token",
          "--max-results",
          "--starting-block-index",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-snapshot-block": {
        "options": [
          "--snapshot-id",
          "--block-index",
          "--block-data",
          "--data-length",
          "--progress",
          "--checksum",
          "--checksum-algorithm",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "start-snapshot": {
        "options": [
          "--volume-size",
          "--parent-snapshot-id",
          "--tags",
          "--description",
          "--client-token",
          "--encrypted",
          "--kms-key-arn",
          "--timeout",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      }
    }
  }
};
