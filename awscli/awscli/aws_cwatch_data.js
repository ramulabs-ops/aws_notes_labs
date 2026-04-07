window.awsCliDataChunk = {
  "cloudwatch": {
    "label": "Cloudwatch",
    "actions": {
      "delete-alarms": {
        "options": [
          "--alarm-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch delete-alarms --alarm-names myalarm"
        ]
      },
      "delete-anomaly-detector": {
        "options": [
          "--namespace",
          "--metric-name",
          "--dimensions",
          "--stat",
          "--single-metric-anomaly-detector",
          "--metric-math-anomaly-detector",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch delete-anomaly-detector --namespace AWS/Logs --metric-name IncomingBytes --stat SampleCount"
        ]
      },
      "delete-dashboards": {
        "options": [
          "--dashboard-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch delete-dashboards --dashboard-names Dashboard-A Dashboard-B"
        ]
      },
      "delete-insight-rules": {
        "options": [
          "--rule-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch delete-insight-rules --rule-names Rule-A Rule-B"
        ]
      },
      "delete-metric-stream": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch delete-metric-stream --name QuickPartial-gSCKvO"
        ]
      },
      "describe-alarm-history": {
        "options": [
          "--alarm-name",
          "--alarm-types",
          "--history-item-type",
          "--start-date",
          "--end-date",
          "--scan-by",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch describe-alarm-history --alarm-name \"myalarm\" --history-item-type StateUpdate"
        ]
      },
      "describe-alarms": {
        "options": [
          "--alarm-names",
          "--alarm-name-prefix",
          "--alarm-types",
          "--children-of-alarm-name",
          "--parents-of-alarm-name",
          "--state-value",
          "--action-prefix",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch describe-alarms --alarm-names \"myalarm\""
        ]
      },
      "describe-alarms-for-metric": {
        "options": [
          "--metric-name",
          "--namespace",
          "--statistic",
          "--extended-statistic",
          "--dimensions",
          "--period",
          "--unit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch describe-alarms-for-metric --metric-name CPUUtilization --namespace AWS/EC2 --dimensions Name=InstanceId,Value=i-0c986c72"
        ]
      },
      "describe-anomaly-detectors": {
        "options": [
          "--namespace",
          "--metric-name",
          "--dimensions",
          "--anomaly-detector-types",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch describe-anomaly-detectors --namespace AWS/Logs"
        ]
      },
      "describe-insight-rules": {
        "options": [
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch describe-insight-rules"
        ]
      },
      "disable-alarm-actions": {
        "options": [
          "--alarm-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch disable-alarm-actions --alarm-names myalarm"
        ]
      },
      "disable-insight-rules": {
        "options": [
          "--rule-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch disable-insight-rules --rule-names Rule-A Rule-B"
        ]
      },
      "enable-alarm-actions": {
        "options": [
          "--alarm-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch enable-alarm-actions --alarm-names myalarm"
        ]
      },
      "enable-insight-rules": {
        "options": [
          "--rule-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch enable-insight-rules --rule-names Rule-A Rule-B"
        ]
      },
      "get-dashboard": {
        "options": [
          "--dashboard-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-dashboard --dashboard-name Dashboard-A"
        ]
      },
      "get-insight-rule-report": {
        "options": [
          "--rule-name",
          "--start-time",
          "--end-time",
          "--period",
          "--max-contributor-count",
          "--metrics",
          "--order-by",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-insight-rule-report --rule-name Rule-A --start-time 2024-10-13T20:15:00Z --end-time 2024-10-13T20:30:00Z --period 300"
        ]
      },
      "get-metric-data": {
        "options": [
          "--metric-data-queries",
          "--start-time",
          "--end-time",
          "--scan-by",
          "--label-options",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-metric-data --metric-data-queries file://file.json --start-time 2024-09-29T22:10:00Z --end-time 2024-09-29T22:15:00Z",
          "aws cloudwatch get-metric-data --metric-data-queries '[{\"Id\":\"m1\",\"MetricStat\":{\"Metric\":{\"Namespace\":\"AWS/Billing\",\"MetricName\":\"EstimatedCharges\",\"Dimensions\":[{\"Name\":\"Currency\",\"Value\":\"USD\"}]},\"Period\":21600,\"Stat\":\"Maximum\"}}]' --start-time 2024-09-26T12:00:00Z --end-time 2024-09-26T18:00:00Z --region us-east-1"
        ]
      },
      "get-metric-statistics": {
        "options": [
          "--namespace",
          "--metric-name",
          "--dimensions",
          "--start-time",
          "--end-time",
          "--period",
          "--statistics",
          "--extended-statistics",
          "--unit",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-metric-statistics --metric-name CPUUtilization --start-time 2014-04-08T23:18:00Z --end-time 2014-04-09T23:18:00Z --period 3600 --namespace AWS/EC2 --statistics Maximum --dimensions Name=InstanceId,Value=i-abcdef",
          "aws cloudwatch get-metric-statistics --metric-name Buffers --namespace MyNameSpace --dimensions Name=InstanceID,Value=i-abcdef Name=InstanceType,Value=m1.small --start-time 2016-10-15T04:00:00Z --end-time 2016-10-19T07:00:00Z --statistics Average --period 60"
        ]
      },
      "get-metric-stream": {
        "options": [
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-metric-stream --name QuickFull-GuaFbs"
        ]
      },
      "get-metric-widget-image": {
        "options": [
          "--metric-widget",
          "--output-format",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch get-metric-widget-image --metric-widget '{\"metrics\":[[\"AWS/EC2\",\"CPUUtilization\",\"InstanceId\",\"i-abcde\"]]}' --output-format png --output text | base64 --decode > image.png"
        ]
      },
      "help": {
        "options": [],
        "examples": []
      },
      "list-dashboards": {
        "options": [
          "--dashboard-name-prefix",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch list-dashboards"
        ]
      },
      "list-managed-insight-rules": {
        "options": [
          "--resource-arn",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "list-metric-streams": {
        "options": [
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch list-metric-streams"
        ]
      },
      "list-metrics": {
        "options": [
          "--namespace",
          "--metric-name",
          "--dimensions",
          "--recently-active",
          "--include-linked-accounts",
          "--owning-account",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch list-metrics --namespace \"AWS/SNS\""
        ]
      },
      "list-tags-for-resource": {
        "options": [
          "--resource-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch list-tags-for-resource --resource-arn arn:aws:cloudwatch:us-east-1:123456789012:alarm:demo"
        ]
      },
      "put-anomaly-detector": {
        "options": [
          "--namespace",
          "--metric-name",
          "--dimensions",
          "--stat",
          "--configuration",
          "--metric-characteristics",
          "--single-metric-anomaly-detector",
          "--metric-math-anomaly-detector",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-anomaly-detector --namespace AWS/Logs --metric-name IncomingBytes --stat SampleCount"
        ]
      },
      "put-composite-alarm": {
        "options": [
          "--actions-enabled",
          "--alarm-actions",
          "--alarm-description",
          "--alarm-name",
          "--alarm-rule",
          "--insufficient-data-actions",
          "--ok-actions",
          "--tags",
          "--actions-suppressor",
          "--actions-suppressor-wait-period",
          "--actions-suppressor-extension-period",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-composite-alarm --alarm-name ProdAlarm --alarm-rule \"ALARM(CPUUtilizationTooHigh) AND ALARM(MemUsageTooHigh)\" --alarm-actions arn:aws:sns:us-east-1:123456789012:demo --actions-enabled"
        ]
      },
      "put-dashboard": {
        "options": [
          "--dashboard-name",
          "--dashboard-body",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-dashboard --dashboard-name Dashboard-A --dashboard-body '{\"widgets\":[{\"height\":6,\"width\":6,\"y\":0,\"x\":0,\"type\":\"metric\",\"properties\":{\"view\":\"timeSeries\",\"stacked\":false,\"metrics\":[[\"Namespace\",\"CPUUtilization\",\"Environment\",\"Prod\",\"Type\",\"App\"]],\"region\":\"us-east-1\"}}]}'"
        ]
      },
      "put-insight-rule": {
        "options": [
          "--rule-name",
          "--rule-state",
          "--rule-definition",
          "--tags",
          "--apply-on-transformed-logs",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-insight-rule --rule-name VPCFlowLogsContributorInsights --rule-definition file://insight-rule.json --rule-state ENABLED"
        ]
      },
      "put-managed-insight-rules": {
        "options": [
          "--managed-rules",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "put-metric-alarm": {
        "options": [
          "--alarm-name",
          "--alarm-description",
          "--actions-enabled",
          "--ok-actions",
          "--alarm-actions",
          "--insufficient-data-actions",
          "--metric-name",
          "--namespace",
          "--statistic",
          "--extended-statistic",
          "--dimensions",
          "--period",
          "--unit",
          "--evaluation-periods",
          "--datapoints-to-alarm",
          "--threshold",
          "--comparison-operator",
          "--treat-missing-data",
          "--evaluate-low-sample-count-percentile",
          "--metrics",
          "--tags",
          "--threshold-metric-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-metric-alarm --alarm-name cpu-mon --alarm-description \"Alarm when CPU exceeds 70 percent\" --metric-name CPUUtilization --namespace AWS/EC2 --statistic Average --period 300 --threshold 70 --comparison-operator GreaterThanThreshold --dimensions \"Name=InstanceId,Value=i-12345678\" --evaluation-periods 2 --alarm-actions arn:aws:sns:us-east-1:111122223333:MyTopic --unit Percent",
          "aws cloudwatch put-metric-alarm --alarm-name \"Default_Test_Alarm3\" --alarm-description \"The default example alarm\" --namespace \"CW EXAMPLE METRICS\" --metric-name Default_Test --statistic Average --period 60 --evaluation-periods 3 --threshold 50 --comparison-operator GreaterThanOrEqualToThreshold --dimensions Name=key1,Value=value1 Name=key2,Value=value2"
        ]
      },
      "put-metric-data": {
        "options": [
          "--namespace",
          "--metric-data",
          "--entity-metric-data",
          "--strict-entity-validation",
          "--metric-name",
          "--timestamp",
          "--unit",
          "--value",
          "--dimensions",
          "--statistic-values",
          "--storage-resolution",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-metric-data --namespace \"Usage Metrics\" --metric-data file://metric.json",
          "aws cloudwatch put-metric-data --metric-name Buffers --namespace MyNameSpace --unit Bytes --value 231434333 --dimensions InstanceID=1-23456789,InstanceType=m1.small"
        ]
      },
      "put-metric-stream": {
        "options": [
          "--name",
          "--include-filters",
          "--exclude-filters",
          "--firehose-arn",
          "--role-arn",
          "--output-format",
          "--tags",
          "--statistics-configurations",
          "--include-linked-accounts-metrics",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch put-metric-stream --name QuickFull-GuaFbs --firehose-arn arn:aws:firehose:us-east-1:123456789012:deliverystream/MetricStreams-QuickFull-GuaFbs-WnySbECG --role-arn arn:aws:iam::123456789012:role/service-role/MetricStreams-FirehosePutRecords-JN10W9B3 --output-format json --no-include-linked-accounts-metrics"
        ]
      },
      "set-alarm-state": {
        "options": [
          "--alarm-name",
          "--state-value",
          "--state-reason",
          "--state-reason-data",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch set-alarm-state --alarm-name \"myalarm\" --state-value ALARM --state-reason \"testing purposes\""
        ]
      },
      "start-metric-streams": {
        "options": [
          "--names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch start-metric-streams --names QuickFull-GuaFbs"
        ]
      },
      "stop-metric-streams": {
        "options": [
          "--names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws cloudwatch stop-metric-streams --names QuickFull-GuaFbs"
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
          "aws cloudwatch tag-resource --resource-arn arn:aws:cloudwatch:us-east-1:123456789012:alarm:demo --tags Key=stack,Value=Production Key=team,Value=Devops"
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
          "aws cloudwatch untag-resource --resource-arn arn:aws:cloudwatch:us-east-1:123456789012:alarm:demo --tag-keys stack team"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      }
    }
  }
};
