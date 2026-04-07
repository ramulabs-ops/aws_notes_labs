window.awsCliDataChunk = {
  "s3": {
    "label": "S3",
    "actions": {
      "cp": {
        "options": [
          "--dryrun",
          "--quiet",
          "--include",
          "--exclude",
          "--acl",
          "--follow-symlinks",
          "--no-guess-mime-type",
          "--sse",
          "--sse-c",
          "--sse-c-key",
          "--sse-kms-key-id",
          "--sse-c-copy-source",
          "--sse-c-copy-source-key",
          "--storage-class",
          "--grants",
          "--website-redirect",
          "--content-type",
          "--cache-control",
          "--content-disposition",
          "--content-encoding",
          "--content-language",
          "--expires",
          "--source-region",
          "--only-show-errors",
          "--no-progress",
          "--page-size",
          "--ignore-glacier-warnings",
          "--force-glacier-transfer",
          "--request-payer",
          "--checksum-mode",
          "--checksum-algorithm",
          "--metadata",
          "--copy-props",
          "--metadata-directive",
          "--expected-size",
          "--recursive"
        ],
        "examples": [
          "aws s3 cp test.txt s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 cp test.txt s3://amzn-s3-demo-bucket/test2.txt --expires 2014-10-01T20:30:00Z",
          "aws s3 cp s3://amzn-s3-demo-bucket/test.txt s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 cp s3://amzn-s3-demo-bucket/test.txt test2.txt",
          "aws s3 cp s3://amzn-s3-demo-bucket/test.txt s3://amzn-s3-demo-bucket2/"
        ]
      },
      "ls": {
        "options": [
          "--recursive",
          "--page-size",
          "--human-readable",
          "--summarize",
          "--request-payer",
          "--bucket-name-prefix",
          "--bucket-region"
        ],
        "examples": [
          "aws s3 ls",
          "aws s3 ls s3://amzn-s3-demo-bucket",
          "aws s3 ls s3://amzn-s3-demo-bucket/noExistPrefix",
          "aws s3 ls s3://amzn-s3-demo-bucket --recursive",
          "aws s3 ls s3://amzn-s3-demo-bucket --recursive --human-readable --summarize"
        ]
      },
      "mb": {
        "options": [],
        "examples": [
          "aws s3 mb s3://amzn-s3-demo-bucket",
          "aws s3 mb s3://amzn-s3-demo-bucket --region us-west-1"
        ]
      },
      "mv": {
        "options": [
          "--dryrun",
          "--quiet",
          "--include",
          "--exclude",
          "--acl",
          "--follow-symlinks",
          "--no-guess-mime-type",
          "--sse",
          "--sse-c",
          "--sse-c-key",
          "--sse-kms-key-id",
          "--sse-c-copy-source",
          "--sse-c-copy-source-key",
          "--storage-class",
          "--grants",
          "--website-redirect",
          "--content-type",
          "--cache-control",
          "--content-disposition",
          "--content-encoding",
          "--content-language",
          "--expires",
          "--source-region",
          "--only-show-errors",
          "--no-progress",
          "--page-size",
          "--ignore-glacier-warnings",
          "--force-glacier-transfer",
          "--request-payer",
          "--checksum-mode",
          "--checksum-algorithm",
          "--metadata",
          "--copy-props",
          "--metadata-directive",
          "--recursive",
          "--validate-same-s3-paths"
        ],
        "examples": [
          "aws s3 mv test.txt s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 mv s3://amzn-s3-demo-bucket/test.txt s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 mv s3://amzn-s3-demo-bucket/test.txt test2.txt",
          "aws s3 mv s3://amzn-s3-demo-bucket/test.txt s3://amzn-s3-demo-bucket2/",
          "aws s3 mv s3://amzn-s3-demo-bucket . --recursive"
        ]
      },
      "presign": {
        "options": [
          "--expires-in"
        ],
        "examples": [
          "aws s3 presign s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 presign s3://amzn-s3-demo-bucket/test2.txt --expires-in 604800"
        ]
      },
      "rb": {
        "options": [
          "--force"
        ],
        "examples": [
          "aws s3 rb s3://amzn-s3-demo-bucket",
          "aws s3 rb s3://amzn-s3-demo-bucket --force"
        ]
      },
      "rm": {
        "options": [
          "--dryrun",
          "--quiet",
          "--recursive",
          "--request-payer",
          "--include",
          "--exclude",
          "--only-show-errors",
          "--page-size"
        ],
        "examples": [
          "aws s3 rm s3://amzn-s3-demo-bucket/test2.txt",
          "aws s3 rm s3://amzn-s3-demo-bucket --recursive",
          "aws s3 rm s3://amzn-s3-demo-bucket/ --recursive --exclude \"*.jpg\"",
          "aws s3 rm s3://amzn-s3-demo-bucket/ --recursive --exclude \"another/*\"",
          "aws s3 rm s3://arn:aws:s3:us-west-2:123456789012:accesspoint/myaccesspoint/mykey"
        ]
      },
      "sync": {
        "options": [
          "--dryrun",
          "--quiet",
          "--include",
          "--exclude",
          "--acl",
          "--follow-symlinks",
          "--no-guess-mime-type",
          "--sse",
          "--sse-c",
          "--sse-c-key",
          "--sse-kms-key-id",
          "--sse-c-copy-source",
          "--sse-c-copy-source-key",
          "--storage-class",
          "--grants",
          "--website-redirect",
          "--content-type",
          "--cache-control",
          "--content-disposition",
          "--content-encoding",
          "--content-language",
          "--expires",
          "--source-region",
          "--only-show-errors",
          "--no-progress",
          "--page-size",
          "--ignore-glacier-warnings",
          "--force-glacier-transfer",
          "--request-payer",
          "--checksum-mode",
          "--checksum-algorithm",
          "--metadata",
          "--copy-props",
          "--metadata-directive",
          "--size-only",
          "--exact-timestamps",
          "--delete"
        ],
        "examples": [
          "aws s3 sync . s3://amzn-s3-demo-bucket",
          "aws s3 sync s3://amzn-s3-demo-bucket s3://amzn-s3-demo-bucket2",
          "aws s3 sync s3://amzn-s3-demo-bucket .",
          "aws s3 sync . s3://amzn-s3-demo-bucket --delete",
          "aws s3 sync . s3://amzn-s3-demo-bucket --exclude \"*.jpg\""
        ]
      },
      "website": {
        "options": [
          "--index-document",
          "--error-document"
        ],
        "examples": [
          "aws s3 website s3://amzn-s3-demo-bucket/ --index-document index.html --error-document error.html"
        ]
      }
    }
  }
};
