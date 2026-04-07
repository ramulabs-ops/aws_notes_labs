window.awsCliDataChunk = {
  "sts": {
    "label": "Sts",
    "actions": {
      "assume-role": {
        "options": [
          "--role-arn",
          "--role-session-name",
          "--policy-arns",
          "--policy",
          "--duration-seconds",
          "--tags",
          "--transitive-tag-keys",
          "--external-id",
          "--serial-number",
          "--token-code",
          "--source-identity",
          "--provided-contexts",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts assume-role --role-arn arn:aws:iam::123456789012:role/xaccounts3access --role-session-name s3-access-example"
        ]
      },
      "assume-role-with-saml": {
        "options": [
          "--role-arn",
          "--principal-arn",
          "--saml-assertion",
          "--policy-arns",
          "--policy",
          "--duration-seconds",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts assume-role-with-saml --role-arn arn:aws:iam::123456789012:role/TestSaml --principal-arn arn:aws:iam::123456789012:saml-provider/SAML-test --saml-assertion \"VERYLONGENCODEDASSERTIONEXAMPLExzYW1sOkF1ZGllbmNlPmJsYW5rPC9zYW1sOkF1ZGllbmNlPjwvc2FtbDpBdWRpZW5jZVJlc3RyaWN0aW9uPjwvc2FtbDpDb25kaXRpb25zPjxzYW1sOlN1YmplY3Q+PHNhbWw6TmFtZUlEIEZvcm1hdD0idXJuOm9hc2lzOm5hbWVzOnRjOlNBTUw6Mi4wOm5hbWVpZC1mb3JtYXQ6dHJhbnNpZW50Ij5TYW1sRXhhbXBsZTwvc2FtbDpOYW1lSUQ+PHNhbWw6U3ViamVjdENvbmZpcm1hdGlvbiBNZXRob2Q9InVybjpvYXNpczpuYW1lczp0YzpTQU1MOjIuMDpjbTpiZWFyZXIiPjxzYW1sOlN1YmplY3RDb25maXJtYXRpb25EYXRhIE5vdE9uT3JBZnRlcj0iMjAxOS0xMS0wMVQyMDoyNTowNS4xNDVaIiBSZWNpcGllbnQ9Imh0dHBzOi8vc2lnbmluLmF3cy5hbWF6b24uY29tL3NhbWwiLz48L3NhbWw6U3ViamVjdENvbmZpcm1hdGlvbj48L3NhbWw6U3ViamVjdD48c2FtbDpBdXRoblN0YXRlbWVudCBBdXRoPD94bWwgdmpSZXNwb25zZT4=\""
        ]
      },
      "assume-role-with-web-identity": {
        "options": [
          "--role-arn",
          "--role-session-name",
          "--web-identity-token",
          "--provider-id",
          "--policy-arns",
          "--policy",
          "--duration-seconds",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts assume-role-with-web-identity --duration-seconds 3600 --role-session-name \"app1\" --provider-id \"www.amazon.com\" --policy-arns \"arn:aws:iam::123456789012:policy/q=webidentitydemopolicy1\",\"arn:aws:iam::123456789012:policy/webidentitydemopolicy2\" --role-arn arn:aws:iam::123456789012:role/FederatedWebIdentityRole --web-identity-token \"Atza%7CIQEBLjAsAhRFiXuWpUXuRvQ9PZL3GMFcYevydwIUFAHZwXZXXXXXXXXJnrulxKDHwy87oGKPznh0D6bEQZTSCzyoCtL_8S07pLpr0zMbn6w1lfVZKNTBdDansFBmtGnIsIapjI6xKR02Yc_2bQ8LZbUXSGm6Ry6_BG7PrtLZtj_dfCTj92xNGed-CrKqjG7nPBjNIL016GGvuS5gSvPRUxWES3VYfm1wl7WTI7jn-Pcb6M-buCgHhFOzTQxod27L9CqnOLio7N3gZAGpsp6n1-AJBOCJckcyXe2c6uD0srOJeZlKUm2eTDVMf8IehDVI0r1QOnTV6KzzAI3OY87Vd_cVMQ\""
        ]
      },
      "assume-root": {
        "options": [
          "--target-principal",
          "--task-policy-arn",
          "--duration-seconds",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts assume-root --duration-seconds 900 --target-principal 111122223333 --task-policy-arn arn=arn:aws:iam::aws:policy/root-task/S3UnlockBucketPolicy"
        ]
      },
      "decode-authorization-message": {
        "options": [
          "--encoded-message",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts decode-authorization-message --encoded-message EXAMPLEWodyRNrtlQARDip-eTA6i6DrlUhHhPQrLWB_lAbl5pAKxl9mPDLexYcGBreyIKQC1BGBIpBKr3dFDkwqeO7e2NMk5j_hmzAiChJN-8oy3EwiCjkUW5fdRNjcRvscGlUo_MhqHqHpR-Ojau7BMjOTWwOtHPhV_Zaz87yENdipr745EjQwRd5LaoL3vN8_5ZfA9UiBMKDgVh1gjqZJFUiQoubv78V1RbHNYnK44ElGKmUWYa020I1y6TNS9LXoNmc62GzkfGvoPGhD13br5tXEOo1rAm3vsPewRDFNkYL-4_1MWWezhRNEpqvXBDXLI9xEux7YYkRtjd45NJLFzZynBUubV8NHOevVuighd1Mvz3OiA-1_oPSe4TBtjfN9s7kjU1z70WpVbUgrLVp1xXTK1rf9Ea7t8shPd-3VzKhjS5tLrweFxNOKwV2GtT76B_fRp8HTYz-pOu3FZjwYStfvTb3GHs3-6rLribGO9jZOktkfE6vqxlFzLyeDr4P2ihC1wty9tArCvvGzIAUNmARQJ2VVWPxioqgoqCzMaDMZEO7wkku7QeakEVZdf00qlNLMmcaVZb1UPNqD-JWP5pwe_mAyqh0NLw-r1S56YC_90onj9A80sNrHlI-tIiNd7tgNTYzDuPQYD2FMDBnp82V9eVmYGtPp5NIeSpuf3fOHanFuBZgENxZQZ2dlH3xJGMTtYayzZrRXjiq_SfX9zeBbpCvrD-0AJK477RM84vmtCrsUpJgx-FaoPIb8LmmKVBLpIB0iFhU9sEHPqKHVPi6jdxXqKaZaFGvYVmVOiuQdNQKuyk0p067POFrZECLjjOtNPBOZCcuEKEXAMPLE"
        ]
      },
      "get-access-key-info": {
        "options": [
          "--access-key-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-caller-identity": {
        "options": [
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts get-caller-identity"
        ]
      },
      "get-federation-token": {
        "options": [
          "--name",
          "--policy",
          "--policy-arns",
          "--duration-seconds",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts get-federation-token --name Bob --policy file://myfile.json --policy-arns arn=arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess --duration-seconds 900"
        ]
      },
      "get-session-token": {
        "options": [
          "--duration-seconds",
          "--serial-number",
          "--token-code",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws sts get-session-token --duration-seconds 900 --serial-number \"YourMFADeviceSerialNumber\" --token-code 123456"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      }
    }
  }
};
