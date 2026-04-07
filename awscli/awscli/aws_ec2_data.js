window.awsCliDataChunk = {
  "ec2": {
    "label": "EC2",
    "actions": {
      "accept-address-transfer": {
        "options": [
          "--address",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-address-transfer --address 100.21.184.216"
        ]
      },
      "accept-capacity-reservation-billing-ownership": {
        "options": [
          "--dry-run",
          "--capacity-reservation-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "accept-reserved-instances-exchange-quote": {
        "options": [
          "--dry-run",
          "--reserved-instance-ids",
          "--target-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-reserved-instances-exchange-quote --reserved-instance-ids 7b8750c3-397e-4da4-bbcb-a45ebexample --target-configurations OfferingId=b747b472-423c-48f3-8cee-679bcexample"
        ]
      },
      "accept-transit-gateway-multicast-domain-associations": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--transit-gateway-attachment-id",
          "--subnet-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "accept-transit-gateway-peering-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-transit-gateway-peering-attachment --transit-gateway-attachment-id tgw-attach-4455667788aabbccd --region us-east-2"
        ]
      },
      "accept-transit-gateway-vpc-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0a34fe6b4fEXAMPLE"
        ]
      },
      "accept-vpc-endpoint-connections": {
        "options": [
          "--dry-run",
          "--service-id",
          "--vpc-endpoint-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-vpc-endpoint-connections --service-id vpce-svc-03d5ebb7d9579a2b3 --vpc-endpoint-ids vpce-0c1308d7312217abc"
        ]
      },
      "accept-vpc-peering-connection": {
        "options": [
          "--dry-run",
          "--vpc-peering-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id pcx-1a2b3c4d"
        ]
      },
      "advertise-byoip-cidr": {
        "options": [
          "--cidr",
          "--asn",
          "--dry-run",
          "--network-border-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 advertise-byoip-cidr --cidr 203.0.113.25/24"
        ]
      },
      "allocate-address": {
        "options": [
          "--domain",
          "--address",
          "--public-ipv4-pool",
          "--network-border-group",
          "--customer-owned-ipv4-pool",
          "--tag-specifications",
          "--ipam-pool-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 allocate-address",
          "aws ec2 allocate-address --network-border-group us-west-2-lax-1",
          "aws ec2 allocate-address --public-ipv4-pool ipv4pool-ec2-1234567890abcdef0",
          "aws ec2 allocate-address --region us-east-1 --ipam-pool-id ipam-pool-1234567890abcdef0 --address 192.0.2.0"
        ]
      },
      "allocate-hosts": {
        "options": [
          "--instance-family",
          "--tag-specifications",
          "--host-recovery",
          "--outpost-arn",
          "--host-maintenance",
          "--asset-ids",
          "--availability-zone-id",
          "--auto-placement",
          "--client-token",
          "--instance-type",
          "--quantity",
          "--availability-zone",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 allocate-hosts --instance-type m5.large --availability-zone eu-west-1a --quantity 1",
          "aws ec2 allocate-hosts --instance-type m5.large --availability-zone eu-west-1a --auto-placement on --host-recovery on --quantity 1",
          "aws ec2 allocate-hosts --instance-type m5.large --availability-zone eu-west-1a --quantity 1 --tag-specifications 'ResourceType=dedicated-host,Tags={Key=purpose,Value=production}'"
        ]
      },
      "allocate-ipam-pool-cidr": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--cidr",
          "--netmask-length",
          "--client-token",
          "--description",
          "--preview-next-cidr",
          "--allowed-cidrs",
          "--disallowed-cidrs",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 allocate-ipam-pool-cidr --ipam-pool-id ipam-pool-0533048da7d823723 --netmask-length 24",
          "aws ec2 allocate-ipam-pool-cidr ^ --ipam-pool-id ipam-pool-0533048da7d823723 ^ --netmask-length 24"
        ]
      },
      "apply-security-groups-to-client-vpn-target-network": {
        "options": [
          "--client-vpn-endpoint-id",
          "--vpc-id",
          "--security-group-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 apply-security-groups-to-client-vpn-target-network --security-group-ids sg-01f6e627a89f4db32 --vpc-id vpc-0e2110c2f324332e0 --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "assign-ipv6-addresses": {
        "options": [
          "--ipv6-prefix-count",
          "--ipv6-prefixes",
          "--network-interface-id",
          "--ipv6-addresses",
          "--ipv6-address-count",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 assign-ipv6-addresses --network-interface-id eni-38664473 --ipv6-addresses 2001:db8:1234:1a00:3304:8879:34cf:4071 2001:db8:1234:1a00:9691:9503:25ad:1761",
          "aws ec2 assign-ipv6-addresses --network-interface-id eni-38664473 --ipv6-address-count 2"
        ]
      },
      "assign-private-ip-addresses": {
        "options": [
          "--ipv4-prefixes",
          "--ipv4-prefix-count",
          "--network-interface-id",
          "--private-ip-addresses",
          "--secondary-private-ip-address-count",
          "--allow-reassignment",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 assign-private-ip-addresses --network-interface-id eni-e5aa89a3 --private-ip-addresses 10.0.0.82",
          "aws ec2 assign-private-ip-addresses --network-interface-id eni-e5aa89a3 --secondary-private-ip-address-count 2"
        ]
      },
      "assign-private-nat-gateway-address": {
        "options": [
          "--nat-gateway-id",
          "--private-ip-addresses",
          "--private-ip-address-count",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 assign-private-nat-gateway-address --nat-gateway-id nat-1234567890abcdef0 --private-ip-address-count 2"
        ]
      },
      "associate-address": {
        "options": [
          "--allocation-id",
          "--instance-id",
          "--public-ip",
          "--dry-run",
          "--network-interface-id",
          "--private-ip-address",
          "--allow-reassociation",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-address --instance-id i-0b263919b6498b123 --allocation-id eipalloc-64d5890a",
          "aws ec2 associate-address --allocation-id eipalloc-64d5890a --network-interface-id eni-1a2b3c4d",
          "aws ec2 associate-address --allocation-id eipalloc-64d5890a --network-interface-id eni-1a2b3c4d --private-ip-address 10.0.0.85"
        ]
      },
      "associate-capacity-reservation-billing-owner": {
        "options": [
          "--dry-run",
          "--capacity-reservation-id",
          "--unused-reservation-billing-owner-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-client-vpn-target-network": {
        "options": [
          "--client-vpn-endpoint-id",
          "--subnet-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-client-vpn-target-network --subnet-id subnet-0123456789abcabca --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "associate-dhcp-options": {
        "options": [
          "--dhcp-options-id",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-dhcp-options --dhcp-options-id dopt-d9070ebb --vpc-id vpc-a01106c2",
          "aws ec2 associate-dhcp-options --dhcp-options-id default --vpc-id vpc-a01106c2"
        ]
      },
      "associate-enclave-certificate-iam-role": {
        "options": [
          "--certificate-arn",
          "--role-arn",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-iam-instance-profile": {
        "options": [
          "--iam-instance-profile",
          "--instance-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-iam-instance-profile --instance-id i-123456789abcde123 --iam-instance-profile Name=admin-role"
        ]
      },
      "associate-instance-event-window": {
        "options": [
          "--dry-run",
          "--instance-event-window-id",
          "--association-target",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target \"InstanceIds=i-1234567890abcdef0,i-0598c7d356eba48d7\"",
          "aws ec2 associate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target \"InstanceTags=[{Key=k2,Value=v2},{Key=k1,Value=v1}]\"",
          "aws ec2 associate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target \"DedicatedHostIds=h-029fa35a02b99801d\""
        ]
      },
      "associate-ipam-byoasn": {
        "options": [
          "--dry-run",
          "--asn",
          "--cidr",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-ipam-resource-discovery": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--ipam-resource-discovery-id",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-ipam-resource-discovery --ipam-id ipam-005f921c17ebd5107 --ipam-resource-discovery-id ipam-res-disco-03e0406de76a044ee --tag-specifications 'ResourceType=ipam-resource-discovery,Tags=[{Key=cost-center,Value=cc123}]' --region us-east-1"
        ]
      },
      "associate-nat-gateway-address": {
        "options": [
          "--nat-gateway-id",
          "--allocation-ids",
          "--private-ip-addresses",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-nat-gateway-address --nat-gateway-id nat-1234567890abcdef0 --allocation-ids eipalloc-0be6ecac95EXAMPLE"
        ]
      },
      "associate-route-server": {
        "options": [
          "--route-server-id",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-route-table": {
        "options": [
          "--gateway-id",
          "--dry-run",
          "--subnet-id",
          "--route-table-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-route-table --route-table-id rtb-22574640 --subnet-id subnet-9d4a7b6c"
        ]
      },
      "associate-security-group-vpc": {
        "options": [
          "--group-id",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-security-group-vpc --group-id sg-04dbb43907d3f8a78 --vpc-id vpc-0bf4c2739bc05a694"
        ]
      },
      "associate-subnet-cidr-block": {
        "options": [
          "--ipv6-ipam-pool-id",
          "--ipv6-netmask-length",
          "--subnet-id",
          "--ipv6-cidr-block",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-subnet-cidr-block --subnet-id subnet-5f46ec3b --ipv6-cidr-block 2001:db8:1234:1a00::/64"
        ]
      },
      "associate-transit-gateway-multicast-domain": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--transit-gateway-attachment-id",
          "--subnet-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-transit-gateway-multicast-domain --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef79d6e597 --transit-gateway-attachment-id tgw-attach-028c1dd0f8f5cbe8e --subnet-ids subnet-000de86e3b49c932a --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef7EXAMPLE"
        ]
      },
      "associate-transit-gateway-policy-table": {
        "options": [
          "--transit-gateway-policy-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-transit-gateway-route-table": {
        "options": [
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-transit-gateway-route-table --transit-gateway-route-table-id tgw-rtb-002573ed1eEXAMPLE --transit-gateway-attachment-id tgw-attach-0b5968d3b6EXAMPLE"
        ]
      },
      "associate-trunk-interface": {
        "options": [
          "--branch-interface-id",
          "--trunk-interface-id",
          "--vlan-id",
          "--gre-key",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "associate-vpc-cidr-block": {
        "options": [
          "--cidr-block",
          "--ipv6-cidr-block-network-border-group",
          "--ipv6-pool",
          "--ipv6-cidr-block",
          "--ipv4-ipam-pool-id",
          "--ipv4-netmask-length",
          "--ipv6-ipam-pool-id",
          "--ipv6-netmask-length",
          "--vpc-id",
          "--amazon-provided-ipv6-cidr-block",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 associate-vpc-cidr-block --amazon-provided-ipv6-cidr-block --ipv6-cidr-block-network-border-group us-west-2-lax-1 --vpc-id vpc-8EXAMPLE",
          "aws ec2 associate-vpc-cidr-block --vpc-id vpc-1EXAMPLE --cidr-block 10.2.0.0/16"
        ]
      },
      "attach-classic-link-vpc": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--vpc-id",
          "--groups",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-classic-link-vpc --instance-id i-1234567890abcdef0 --vpc-id vpc-88888888 --groups sg-12312312"
        ]
      },
      "attach-internet-gateway": {
        "options": [
          "--dry-run",
          "--internet-gateway-id",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-internet-gateway --internet-gateway-id igw-0d0fb496b3EXAMPLE --vpc-id vpc-0a60eb65b4EXAMPLE"
        ]
      },
      "attach-network-interface": {
        "options": [
          "--network-card-index",
          "--ena-srd-specification",
          "--ena-queue-count",
          "--dry-run",
          "--network-interface-id",
          "--instance-id",
          "--device-index",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-network-interface --network-interface-id eni-0dc56a8d4640ad10a --instance-id i-1234567890abcdef0 --device-index 1",
          "aws ec2 attach-network-interface --network-interface-id eni-07483b1897541ad83 --instance-id i-01234567890abcdef --network-card-index 1 --device-index 1"
        ]
      },
      "attach-verified-access-trust-provider": {
        "options": [
          "--verified-access-instance-id",
          "--verified-access-trust-provider-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-verified-access-trust-provider --verified-access-instance-id vai-0ce000c0b7643abea --verified-access-trust-provider-id vatp-0bb32de759a3e19e7"
        ]
      },
      "attach-volume": {
        "options": [
          "--device",
          "--instance-id",
          "--volume-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-volume --volume-id vol-1234567890abcdef0 --instance-id i-01474ef662b89480 --device /dev/sdf"
        ]
      },
      "attach-vpn-gateway": {
        "options": [
          "--vpc-id",
          "--vpn-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 attach-vpn-gateway --vpn-gateway-id vgw-9a4cacf3 --vpc-id vpc-a01106c2"
        ]
      },
      "authorize-client-vpn-ingress": {
        "options": [
          "--client-vpn-endpoint-id",
          "--target-network-cidr",
          "--access-group-id",
          "--authorize-all-groups",
          "--description",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 authorize-client-vpn-ingress --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --target-network-cidr 0.0.0.0/0 --authorize-all-groups"
        ]
      },
      "authorize-security-group-egress": {
        "options": [
          "--tag-specifications",
          "--dry-run",
          "--group-id",
          "--ip-permissions",
          "--protocol",
          "--port",
          "--cidr",
          "--source-group",
          "--group-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 authorize-security-group-egress --group-id sg-1234567890abcdef0 --ip-permissions 'IpProtocol=tcp,FromPort=80,ToPort=80,IpRanges=[{CidrIp=10.0.0.0/16}]'",
          "aws ec2 authorize-security-group-egress --group-id sg-1234567890abcdef0 --ip-permissions 'IpProtocol=tcp,FromPort=80,ToPort=80,UserIdGroupPairs=[{GroupId=sg-0aad1c26bbeec5c22}]'"
        ]
      },
      "authorize-security-group-ingress": {
        "options": [
          "--group-id",
          "--group-name",
          "--ip-permissions",
          "--tag-specifications",
          "--dry-run",
          "--protocol",
          "--port",
          "--cidr",
          "--source-group",
          "--group-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 authorize-security-group-ingress --group-id sg-1234567890abcdef0 --protocol tcp --port 22 --cidr 203.0.113.0/24",
          "aws ec2 authorize-security-group-ingress --group-id sg-1234567890abcdef0 --protocol tcp --port 80 --source-group sg-1a2b3c4d",
          "aws ec2 authorize-security-group-ingress --group-id sg-1234567890abcdef0 --ip-permissions 'IpProtocol=tcp,FromPort=3389,ToPort=3389,IpRanges=[{CidrIp=172.31.0.0/16}]\" \"IpProtocol=icmp,FromPort=-1,ToPort=-1,IpRanges=[{CidrIp=172.31.0.0/16}]'",
          "aws ec2 authorize-security-group-ingress --group-id sg-1234567890abcdef0 --ip-permissions 'IpProtocol=icmp,FromPort=3,ToPort=4,IpRanges=[{CidrIp=0.0.0.0/0}]'",
          "aws ec2 authorize-security-group-ingress --group-id sg-1234567890abcdef0 --ip-permissions 'IpProtocol=tcp,FromPort=22,ToPort=22,Ipv6Ranges=[{CidrIpv6=2001:db8:1234:1a00::/64}]'"
        ]
      },
      "bundle-instance": {
        "options": [
          "--instance-id",
          "--storage",
          "--dry-run",
          "--bucket",
          "--prefix",
          "--owner-akid",
          "--owner-sak",
          "--policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 bundle-instance --instance-id i-1234567890abcdef0 --bucket bundletasks --prefix winami --owner-akid AK12AJEXAMPLE --owner-sak example123example"
        ]
      },
      "cancel-bundle-task": {
        "options": [
          "--bundle-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-bundle-task --bundle-id bun-2a4e041c"
        ]
      },
      "cancel-capacity-reservation": {
        "options": [
          "--capacity-reservation-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-capacity-reservation --capacity-reservation-id cr-1234abcd56EXAMPLE"
        ]
      },
      "cancel-capacity-reservation-fleets": {
        "options": [
          "--dry-run",
          "--capacity-reservation-fleet-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-capacity-reservation-fleets --capacity-reservation-fleet-ids crf-abcdef01234567890"
        ]
      },
      "cancel-conversion-task": {
        "options": [
          "--dry-run",
          "--conversion-task-id",
          "--reason-message",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-conversion-task --conversion-task-id import-i-fh95npoc"
        ]
      },
      "cancel-declarative-policies-report": {
        "options": [
          "--dry-run",
          "--report-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "cancel-export-task": {
        "options": [
          "--export-task-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-export-task --export-task-id export-i-fgelt0i7"
        ]
      },
      "cancel-image-launch-permission": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-image-launch-permission --image-id ami-0123456789example --region us-east-1"
        ]
      },
      "cancel-import-task": {
        "options": [
          "--cancel-reason",
          "--dry-run",
          "--import-task-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-import-task --import-task-id import-ami-1234567890abcdef0"
        ]
      },
      "cancel-reserved-instances-listing": {
        "options": [
          "--reserved-instances-listing-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-reserved-instances-listing --reserved-instances-listing-id 5ec28771-05ff-4b9b-aa31-9e57dexample"
        ]
      },
      "cancel-spot-fleet-requests": {
        "options": [
          "--dry-run",
          "--spot-fleet-request-ids",
          "--terminate-instances",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-spot-fleet-requests --spot-fleet-request-ids sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE --terminate-instances",
          "aws ec2 cancel-spot-fleet-requests --spot-fleet-request-ids sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE --no-terminate-instances"
        ]
      },
      "cancel-spot-instance-requests": {
        "options": [
          "--dry-run",
          "--spot-instance-request-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 cancel-spot-instance-requests --spot-instance-request-ids sir-08b93456"
        ]
      },
      "confirm-product-instance": {
        "options": [
          "--instance-id",
          "--product-code",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 confirm-product-instance --product-code 774F4FF8 --instance-id i-1234567890abcdef0"
        ]
      },
      "copy-fpga-image": {
        "options": [
          "--dry-run",
          "--source-fpga-image-id",
          "--description",
          "--name",
          "--source-region",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 copy-fpga-image --name copy-afi --source-fpga-image-id afi-0d123e123bfc85abc --source-region us-east-1 --region eu-west-1"
        ]
      },
      "copy-image": {
        "options": [
          "--client-token",
          "--description",
          "--encrypted",
          "--kms-key-id",
          "--name",
          "--source-image-id",
          "--source-region",
          "--destination-outpost-arn",
          "--copy-image-tags",
          "--tag-specifications",
          "--snapshot-copy-completion-duration-minutes",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 copy-image --region us-east-1 --name ami-name --source-region us-west-2 --source-image-id ami-066877671789bd71b --description \"This is my copied image.\"",
          "aws ec2 copy-image --source-region us-west-2 --name ami-name --source-image-id ami-066877671789bd71b --encrypted --kms-key-id alias/my-kms-key",
          "aws ec2 copy-image --region us-east-1 --name ami-name --source-region us-west-2 --source-image-id ami-066877671789bd71b --description \"This is my copied image.\" --copy-image-tags"
        ]
      },
      "copy-snapshot": {
        "options": [
          "--description",
          "--destination-outpost-arn",
          "--destination-region",
          "--encrypted",
          "--kms-key-id",
          "--presigned-url",
          "--source-region",
          "--source-snapshot-id",
          "--tag-specifications",
          "--completion-duration-minutes",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 copy-snapshot --region us-east-1 --source-region us-west-2 --source-snapshot-id snap-066877671789bd71b --description 'This is my copied snapshot.'",
          "aws ec2 copy-snapshot --source-region us-west-2 --source-snapshot-id snap-066877671789bd71b --encrypted --kms-key-id alias/my-kms-key"
        ]
      },
      "create-capacity-reservation": {
        "options": [
          "--client-token",
          "--instance-type",
          "--instance-platform",
          "--availability-zone",
          "--availability-zone-id",
          "--tenancy",
          "--instance-count",
          "--ebs-optimized",
          "--ephemeral-storage",
          "--end-date",
          "--end-date-type",
          "--instance-match-criteria",
          "--tag-specifications",
          "--dry-run",
          "--outpost-arn",
          "--placement-group-arn",
          "--start-date",
          "--commitment-duration",
          "--delivery-preference",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-capacity-reservation --availability-zone eu-west-1a --instance-type t2.medium --instance-platform Linux/UNIX --instance-count 3",
          "aws ec2 create-capacity-reservation --availability-zone eu-west-1a --instance-type m5.large --instance-platform Linux/UNIX --instance-count 3 --end-date-type limited --end-date 2019-08-31T23:59:59Z",
          "aws ec2 create-capacity-reservation --availability-zone eu-west-1a --instance-type m5.large --instance-platform Linux/UNIX --instance-count 3 --instance-match-criteria targeted"
        ]
      },
      "create-capacity-reservation-by-splitting": {
        "options": [
          "--dry-run",
          "--client-token",
          "--source-capacity-reservation-id",
          "--instance-count",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-capacity-reservation-fleet": {
        "options": [
          "--allocation-strategy",
          "--client-token",
          "--instance-type-specifications",
          "--tenancy",
          "--total-target-capacity",
          "--end-date",
          "--instance-match-criteria",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-capacity-reservation-fleet --total-target-capacity 24 --allocation-strategy prioritized --instance-match-criteria open --tenancy default --end-date 2022-12-31T23:59:59.000Z --instance-type-specifications file://instanceTypeSpecification.json"
        ]
      },
      "create-carrier-gateway": {
        "options": [
          "--vpc-id",
          "--tag-specifications",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-carrier-gateway --vpc-id vpc-0c529aEXAMPLE1111"
        ]
      },
      "create-client-vpn-endpoint": {
        "options": [
          "--client-cidr-block",
          "--server-certificate-arn",
          "--authentication-options",
          "--connection-log-options",
          "--dns-servers",
          "--transport-protocol",
          "--vpn-port",
          "--description",
          "--split-tunnel",
          "--dry-run",
          "--client-token",
          "--tag-specifications",
          "--security-group-ids",
          "--vpc-id",
          "--self-service-portal",
          "--client-connect-options",
          "--session-timeout-hours",
          "--client-login-banner-options",
          "--client-route-enforcement-options",
          "--disconnect-on-session-timeout",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-client-vpn-endpoint --client-cidr-block \"172.31.0.0/16\" --server-certificate-arn arn:aws:acm:ap-south-1:123456789012:certificate/a1b2c3d4-5678-90ab-cdef-11111EXAMPLE --authentication-options Type=certificate-authentication,MutualAuthentication={ClientRootCertificateChainArn=arn:aws:acm:ap-south-1:123456789012:certificate/a1b2c3d4-5678-90ab-cdef-22222EXAMPLE} --connection-log-options Enabled=false"
        ]
      },
      "create-client-vpn-route": {
        "options": [
          "--client-vpn-endpoint-id",
          "--destination-cidr-block",
          "--target-vpc-subnet-id",
          "--description",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-client-vpn-route --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --destination-cidr-block 0.0.0.0/0 --target-vpc-subnet-id subnet-0123456789abcabca"
        ]
      },
      "create-coip-cidr": {
        "options": [
          "--cidr",
          "--coip-pool-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-coip-cidr --cidr 15.0.0.0/24 --coip-pool-id ipv4pool-coip-1234567890abcdefg"
        ]
      },
      "create-coip-pool": {
        "options": [
          "--local-gateway-route-table-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-coip-pool --local-gateway-route-table-id lgw-rtb-abcdefg1234567890"
        ]
      },
      "create-customer-gateway": {
        "options": [
          "--bgp-asn",
          "--public-ip",
          "--certificate-arn",
          "--type",
          "--tag-specifications",
          "--device-name",
          "--ip-address",
          "--bgp-asn-extended",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-customer-gateway --type ipsec.1 --public-ip 12.1.2.3 --bgp-asn 65534"
        ]
      },
      "create-default-subnet": {
        "options": [
          "--availability-zone",
          "--dry-run",
          "--ipv6-native",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-default-subnet --availability-zone us-east-2a"
        ]
      },
      "create-default-vpc": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-default-vpc"
        ]
      },
      "create-delegate-mac-volume-ownership-task": {
        "options": [
          "--client-token",
          "--dry-run",
          "--instance-id",
          "--mac-credentials",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-dhcp-options": {
        "options": [
          "--dhcp-configurations",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-dhcp-options --dhcp-configuration"
        ]
      },
      "create-egress-only-internet-gateway": {
        "options": [
          "--client-token",
          "--dry-run",
          "--vpc-id",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-egress-only-internet-gateway --vpc-id vpc-0c62a468"
        ]
      },
      "create-fleet": {
        "options": [
          "--dry-run",
          "--client-token",
          "--spot-options",
          "--on-demand-options",
          "--excess-capacity-termination-policy",
          "--launch-template-configs",
          "--target-capacity-specification",
          "--terminate-instances-with-expiration",
          "--type",
          "--valid-from",
          "--valid-until",
          "--replace-unhealthy-instances",
          "--tag-specifications",
          "--context",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-fleet --cli-input-json file://file_name.json",
          "aws ec2 create-fleet --cli-input-json file://file_name.json",
          "aws ec2 create-fleet --cli-input-json file://file_name.json",
          "aws ec2 create-fleet --cli-input-json file://file_name.jsonContents of file_name.json::"
        ]
      },
      "create-flow-logs": {
        "options": [
          "--dry-run",
          "--client-token",
          "--deliver-logs-permission-arn",
          "--deliver-cross-account-role",
          "--log-group-name",
          "--resource-ids",
          "--resource-type",
          "--traffic-type",
          "--log-destination-type",
          "--log-destination",
          "--log-format",
          "--tag-specifications",
          "--max-aggregation-interval",
          "--destination-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-flow-logs --resource-type NetworkInterface --resource-ids eni-11223344556677889 --traffic-type REJECT --log-group-name my-flow-logs --deliver-logs-permission-arn arn:aws:iam::123456789101:role/publishFlowLogs",
          "aws ec2 create-flow-logs --resource-type VPC --resource-ids vpc-00112233344556677 --traffic-type ALL --log-destination-type s3 --log-destination arn:aws:s3:::flow-log-bucket/my-custom-flow-logs/ --log-format '${version} ${vpc-id} ${subnet-id} ${instance-id} ${srcaddr} ${dstaddr} ${srcport} ${dstport} ${protocol} ${tcp-flags} ${type} ${pkt-srcaddr} ${pkt-dstaddr}'",
          "aws ec2 create-flow-logs --resource-type VPC --resource-ids vpc-00112233344556677 --traffic-type ALL --log-destination-type s3 --log-destination arn:aws:s3:::flow-log-bucket/my-custom-flow-logs/ --max-aggregation-interval 60"
        ]
      },
      "create-fpga-image": {
        "options": [
          "--dry-run",
          "--input-storage-location",
          "--logs-storage-location",
          "--description",
          "--name",
          "--client-token",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-fpga-image --name my-afi --description test-afi --input-storage-location Bucket=my-fpga-bucket,Key=dcp/17_12_22-103226.Developer_CL.tar --logs-storage-location Bucket=my-fpga-bucket,Key=logs"
        ]
      },
      "create-image": {
        "options": [
          "--tag-specifications",
          "--dry-run",
          "--instance-id",
          "--name",
          "--description",
          "--no-reboot",
          "--block-device-mappings",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-image --instance-id i-1234567890abcdef0 --name \"My server\" --description \"An AMI for my server\"",
          "aws ec2 create-image --instance-id i-1234567890abcdef0 --name \"My server\" --no-reboot",
          "aws ec2 create-image --instance-id i-1234567890abcdef0 --name \"My server\" --tag-specifications \"ResourceType=image,Tags=[{Key=cost-center,Value=cc123}]\" \"ResourceType=snapshot,Tags=[{Key=cost-center,Value=cc123}]\""
        ]
      },
      "create-instance-connect-endpoint": {
        "options": [
          "--dry-run",
          "--subnet-id",
          "--security-group-ids",
          "--preserve-client-ip",
          "--client-token",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-instance-connect-endpoint --region us-east-1 --subnet-id subnet-0123456789example"
        ]
      },
      "create-instance-event-window": {
        "options": [
          "--dry-run",
          "--name",
          "--time-ranges",
          "--cron-expression",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-instance-event-window --region us-east-1 --time-range StartWeekDay=monday,StartHour=2,EndWeekDay=wednesday,EndHour=8 --tag-specifications \"ResourceType=instance-event-window,Tags=[{Key=K1,Value=V1}]\" --name myEventWindowName",
          "aws ec2 create-instance-event-window --region us-east-1 --cron-expression \"* 21-23 * * 2,3\" --tag-specifications \"ResourceType=instance-event-window,Tags=[{Key=K1,Value=V1}]\" --name myEventWindowName"
        ]
      },
      "create-instance-export-task": {
        "options": [
          "--tag-specifications",
          "--description",
          "--instance-id",
          "--target-environment",
          "--export-to-s3-task",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-instance-export-task --description \"RHEL5 instance\" --instance-id i-1234567890abcdef0 --target-environment vmware --export-to-s3-task DiskImageFormat=vmdk,ContainerFormat=ova,S3Bucket=myexportbucket,S3Prefix=RHEL5"
        ]
      },
      "create-internet-gateway": {
        "options": [
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-internet-gateway --tag-specifications ResourceType=internet-gateway,Tags=[{Key=Name,Value=my-igw}]"
        ]
      },
      "create-ipam": {
        "options": [
          "--dry-run",
          "--description",
          "--operating-regions",
          "--tag-specifications",
          "--client-token",
          "--tier",
          "--enable-private-gua",
          "--metered-account",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-ipam --description \"Example description\" --operating-regions \"RegionName=us-east-2\" \"RegionName=us-west-1\" --tag-specifications 'ResourceType=ipam,Tags=[{Key=Name,Value=ExampleIPAM}]'",
          "aws ec2 create-ipam ^ --description \"Example description\" ^ --operating-regions \"RegionName=us-east-2\" \"RegionName=us-west-1\" ^ --tag-specifications ResourceType=ipam,Tags=[{Key=Name,Value=ExampleIPAM}]"
        ]
      },
      "create-ipam-external-resource-verification-token": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-ipam-pool": {
        "options": [
          "--dry-run",
          "--ipam-scope-id",
          "--locale",
          "--source-ipam-pool-id",
          "--description",
          "--address-family",
          "--auto-import",
          "--publicly-advertisable",
          "--allocation-min-netmask-length",
          "--allocation-max-netmask-length",
          "--allocation-default-netmask-length",
          "--allocation-resource-tags",
          "--tag-specifications",
          "--client-token",
          "--aws-service",
          "--public-ip-source",
          "--source-resource",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-ipam-pool --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 --address-family ipv4 --auto-import --allocation-min-netmask-length 16 --allocation-max-netmask-length 26 --allocation-default-netmask-length 24 --allocation-resource-tags \"Key=Environment,Value=Preprod\" --tag-specifications 'ResourceType=ipam-pool,Tags=[{Key=Name,Value=\"Preprod pool\"}]'",
          "aws ec2 create-ipam-pool ^ --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 ^ --address-family ipv4 ^ --auto-import ^ --allocation-min-netmask-length 16 ^ --allocation-max-netmask-length 26 ^ --allocation-default-netmask-length 24 ^ --allocation-resource-tags \"Key=Environment,Value=Preprod\" ^ --tag-specifications ResourceType=ipam-pool,Tags=[{Key=Name,Value=\"Preprod pool\"}]"
        ]
      },
      "create-ipam-resource-discovery": {
        "options": [
          "--dry-run",
          "--description",
          "--operating-regions",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-ipam-resource-discovery --description 'Example-resource-discovery' --tag-specifications 'ResourceType=ipam-resource-discovery,Tags=[{Key=cost-center,Value=cc123}]' --operating-regions RegionName='us-west-1' RegionName='us-west-2' --region us-east-1"
        ]
      },
      "create-ipam-scope": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--description",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-ipam-scope --ipam-id ipam-08440e7a3acde3908 --description \"Example description\" --tag-specifications 'ResourceType=ipam-scope,Tags=[{Key=Name,Value=\"Example name value\"}]'",
          "aws ec2 create-ipam-scope ^ --ipam-id ipam-08440e7a3acde3908 ^ --description \"Example description\" ^ --tag-specifications ResourceType=ipam-scope,Tags=[{Key=Name,Value=\"Example name value\"}]"
        ]
      },
      "create-key-pair": {
        "options": [
          "--key-name",
          "--key-type",
          "--tag-specifications",
          "--key-format",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-key-pair --key-name MyKeyPair"
        ]
      },
      "create-launch-template": {
        "options": [
          "--dry-run",
          "--client-token",
          "--launch-template-name",
          "--version-description",
          "--launch-template-data",
          "--operator",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-launch-template --launch-template-name TemplateForWebServer --version-description WebVersion1 --launch-template-data '{\"NetworkInterfaces\":[{\"AssociatePublicIpAddress\":true,\"DeviceIndex\":0,\"Ipv6AddressCount\":1,\"SubnetId\":\"subnet-7b16de0c\"}],\"ImageId\":\"ami-8c1be5f6\",\"InstanceType\":\"t2.small\",\"TagSpecifications\":[{\"ResourceType\":\"instance\",\"Tags\":[{\"Key\":\"purpose\",\"Value\":\"webserver\"}]}]}'",
          "aws ec2 create-launch-template --launch-template-name TemplateForAutoScaling --version-description AutoScalingVersion1 --launch-template-data '{\"NetworkInterfaces\":[{\"DeviceIndex\":0,\"AssociatePublicIpAddress\":true,\"Groups\":[\"sg-7c227019,sg-903004f8\"],\"DeleteOnTermination\":true}],\"ImageId\":\"ami-b42209de\",\"InstanceType\":\"m4.large\",\"TagSpecifications\":[{\"ResourceType\":\"instance\",\"Tags\":[{\"Key\":\"environment\",\"Value\":\"production\"},{\"Key\":\"purpose\",\"Value\":\"webserver\"}]},{\"ResourceType\":\"volume\",\"Tags\":[{\"Key\":\"environment\",\"Value\":\"production\"},{\"Key\":\"cost-center\",\"Value\":\"cc123\"}]}],\"BlockDeviceMappings\":[{\"DeviceName\":\"/dev/sda1\",\"Ebs\":{\"VolumeSize\":100}}]}' --region us-east-1",
          "aws ec2 create-launch-template --launch-template-name TemplateForEncryption --launch-template-data file://config.json"
        ]
      },
      "create-launch-template-version": {
        "options": [
          "--dry-run",
          "--client-token",
          "--launch-template-id",
          "--launch-template-name",
          "--source-version",
          "--version-description",
          "--launch-template-data",
          "--resolve-alias",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-launch-template-version --launch-template-id lt-0abcd290751193123 --version-description WebVersion2 --source-version 1 --launch-template-data '{\"ImageId\":\"ami-c998b6b2\"}'"
        ]
      },
      "create-local-gateway-route": {
        "options": [
          "--destination-cidr-block",
          "--local-gateway-route-table-id",
          "--local-gateway-virtual-interface-group-id",
          "--dry-run",
          "--network-interface-id",
          "--destination-prefix-list-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-local-gateway-route --destination-cidr-block 0.0.0.0/0 --local-gateway-route-table-id lgw-rtb-059615ef7dEXAMPLE"
        ]
      },
      "create-local-gateway-route-table": {
        "options": [
          "--local-gateway-id",
          "--mode",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-local-gateway-route-table --local-gateway-id lgw-1a2b3c4d5e6f7g8h9 --mode direct-vpc-routing"
        ]
      },
      "create-local-gateway-route-table-virtual-interface-group-association": {
        "options": [
          "--local-gateway-route-table-id",
          "--local-gateway-virtual-interface-group-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-local-gateway-route-table-virtual-interface-group-association --local-gateway-route-table-id lgw-rtb-exampleidabcd1234 --local-gateway-virtual-interface-group-id lgw-vif-grp-exampleid0123abcd"
        ]
      },
      "create-local-gateway-route-table-vpc-association": {
        "options": [
          "--local-gateway-route-table-id",
          "--vpc-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-local-gateway-route-table-vpc-association --local-gateway-route-table-id lgw-rtb-059615ef7dEXAMPLE --vpc-id vpc-07ef66ac71EXAMPLE"
        ]
      },
      "create-local-gateway-virtual-interface": {
        "options": [
          "--local-gateway-virtual-interface-group-id",
          "--outpost-lag-id",
          "--vlan",
          "--local-address",
          "--peer-address",
          "--peer-bgp-asn",
          "--tag-specifications",
          "--dry-run",
          "--peer-bgp-asn-extended",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-local-gateway-virtual-interface-group": {
        "options": [
          "--local-gateway-id",
          "--local-bgp-asn",
          "--local-bgp-asn-extended",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-mac-system-integrity-protection-modification-task": {
        "options": [
          "--client-token",
          "--dry-run",
          "--instance-id",
          "--mac-credentials",
          "--mac-system-integrity-protection-configuration",
          "--mac-system-integrity-protection-status",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-managed-prefix-list": {
        "options": [
          "--dry-run",
          "--prefix-list-name",
          "--entries",
          "--max-entries",
          "--tag-specifications",
          "--address-family",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-managed-prefix-list --address-family IPv4 --max-entries 10 --entries Cidr=10.0.0.0/16,Description=vpc-a Cidr=10.2.0.0/16,Description=vpc-b --prefix-list-name vpc-cidrs"
        ]
      },
      "create-nat-gateway": {
        "options": [
          "--allocation-id",
          "--client-token",
          "--dry-run",
          "--subnet-id",
          "--tag-specifications",
          "--connectivity-type",
          "--private-ip-address",
          "--secondary-allocation-ids",
          "--secondary-private-ip-addresses",
          "--secondary-private-ip-address-count",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-nat-gateway --subnet-id subnet-0250c25a1fEXAMPLE --allocation-id eipalloc-09ad461b0dEXAMPLE",
          "aws ec2 create-nat-gateway --subnet-id subnet-0250c25a1fEXAMPLE --connectivity-type private"
        ]
      },
      "create-network-acl": {
        "options": [
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-acl --vpc-id vpc-a01106c2"
        ]
      },
      "create-network-acl-entry": {
        "options": [
          "--dry-run",
          "--network-acl-id",
          "--rule-number",
          "--protocol",
          "--rule-action",
          "--egress",
          "--cidr-block",
          "--ipv6-cidr-block",
          "--icmp-type-code",
          "--port-range",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-acl-entry --network-acl-id acl-5fb85d36 --ingress --rule-number 100 --protocol udp --port-range From=53,To=53 --cidr-block 0.0.0.0/0 --rule-action allow",
          "aws ec2 create-network-acl-entry --network-acl-id acl-5fb85d36 --ingress --rule-number 120 --protocol tcp --port-range From=80,To=80 --ipv6-cidr-block ::/0 --rule-action allow"
        ]
      },
      "create-network-insights-access-scope": {
        "options": [
          "--match-paths",
          "--exclude-paths",
          "--client-token",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-insights-access-scope --cli-input-json file://access-scope-file.json"
        ]
      },
      "create-network-insights-path": {
        "options": [
          "--source-ip",
          "--destination-ip",
          "--source",
          "--destination",
          "--protocol",
          "--destination-port",
          "--tag-specifications",
          "--dry-run",
          "--client-token",
          "--filter-at-source",
          "--filter-at-destination",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-insights-path --source igw-0797cccdc9d73b0e5 --destination i-0495d385ad28331c7 --destination-port 22 --protocol TCP"
        ]
      },
      "create-network-interface": {
        "options": [
          "--ipv4-prefixes",
          "--ipv4-prefix-count",
          "--ipv6-prefixes",
          "--ipv6-prefix-count",
          "--interface-type",
          "--tag-specifications",
          "--client-token",
          "--enable-primary-ipv6",
          "--connection-tracking-specification",
          "--operator",
          "--subnet-id",
          "--description",
          "--private-ip-address",
          "--groups",
          "--private-ip-addresses",
          "--secondary-private-ip-address-count",
          "--ipv6-addresses",
          "--ipv6-address-count",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-interface --subnet-id subnet-00a24d0d67acf6333 --description \"my network interface\" --groups sg-09dfba7ed20cda78b --private-ip-address 10.0.8.17",
          "aws ec2 create-network-interface --subnet-id subnet-00a24d0d67acf6333 --description \"my dual stack network interface\" --ipv6-address-count 1 --groups sg-09dfba7ed20cda78b",
          "aws ec2 create-network-interface --subnet-id subnet-00a24d0d67acf6333 --groups sg-02e57dbcfe0331c1b --connection-tracking-specification TcpEstablishedTimeout=86400,UdpTimeout=60",
          "aws ec2 create-network-interface --interface-type efa --subnet-id subnet-00a24d0d67acf6333 --description \"my efa\" --groups sg-02e57dbcfe0331c1b"
        ]
      },
      "create-network-interface-permission": {
        "options": [
          "--network-interface-id",
          "--aws-account-id",
          "--aws-service",
          "--permission",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-network-interface-permission --network-interface-id eni-1a2b3c4d --aws-account-id 123456789012 --permission INSTANCE-ATTACH"
        ]
      },
      "create-placement-group": {
        "options": [
          "--partition-count",
          "--tag-specifications",
          "--spread-level",
          "--dry-run",
          "--group-name",
          "--strategy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-placement-group --group-name my-cluster --strategy cluster",
          "aws ec2 create-placement-group --group-name HDFS-Group-A --strategy partition --partition-count 5"
        ]
      },
      "create-public-ipv4-pool": {
        "options": [
          "--dry-run",
          "--tag-specifications",
          "--network-border-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-replace-root-volume-task": {
        "options": [
          "--instance-id",
          "--snapshot-id",
          "--client-token",
          "--dry-run",
          "--tag-specifications",
          "--image-id",
          "--delete-replaced-root-volume",
          "--volume-initialization-rate",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-replace-root-volume-task --instance-id i-0123456789abcdefa",
          "aws ec2 create-replace-root-volume-task --instance-id i-0123456789abcdefa --snapshot-id snap-0abcdef1234567890"
        ]
      },
      "create-reserved-instances-listing": {
        "options": [
          "--reserved-instances-id",
          "--instance-count",
          "--price-schedules",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-reserved-instances-listing --reserved-instances-id 5ec28771-05ff-4b9b-aa31-9e57dexample --instance-count 3 --price-schedules CurrencyCode=USD,Price=25.50 --client-token 550e8400-e29b-41d4-a716-446655440000"
        ]
      },
      "create-restore-image-task": {
        "options": [
          "--bucket",
          "--object-key",
          "--name",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-restore-image-task --object-key ami-1234567890abcdef0.bin --bucket my-ami-bucket --name 'New AMI Name'"
        ]
      },
      "create-route": {
        "options": [
          "--destination-prefix-list-id",
          "--vpc-endpoint-id",
          "--transit-gateway-id",
          "--local-gateway-id",
          "--carrier-gateway-id",
          "--core-network-arn",
          "--dry-run",
          "--route-table-id",
          "--destination-cidr-block",
          "--gateway-id",
          "--destination-ipv6-cidr-block",
          "--egress-only-internet-gateway-id",
          "--instance-id",
          "--network-interface-id",
          "--vpc-peering-connection-id",
          "--nat-gateway-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-route --route-table-id rtb-22574640 --destination-cidr-block 0.0.0.0/0 --gateway-id igw-c0a643a9",
          "aws ec2 create-route --route-table-id rtb-g8ff4ea2 --destination-cidr-block 10.0.0.0/16 --vpc-peering-connection-id pcx-1a2b3c4d",
          "aws ec2 create-route --route-table-id rtb-dce620b8 --destination-ipv6-cidr-block ::/0 --egress-only-internet-gateway-id eigw-01eadbd45ecd7943f"
        ]
      },
      "create-route-server": {
        "options": [
          "--amazon-side-asn",
          "--client-token",
          "--dry-run",
          "--persist-routes",
          "--persist-routes-duration",
          "--sns-notifications-enabled",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-route-server-endpoint": {
        "options": [
          "--route-server-id",
          "--subnet-id",
          "--client-token",
          "--dry-run",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-route-server-peer": {
        "options": [
          "--route-server-endpoint-id",
          "--peer-address",
          "--bgp-options",
          "--dry-run",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-route-table": {
        "options": [
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-route-table --vpc-id vpc-a01106c2"
        ]
      },
      "create-security-group": {
        "options": [
          "--description",
          "--group-name",
          "--vpc-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-security-group --group-name MySecurityGroup --description \"My security group\"",
          "aws ec2 create-security-group --group-name MySecurityGroup --description \"My security group\" --vpc-id vpc-1a2b3c4d"
        ]
      },
      "create-snapshot": {
        "options": [
          "--description",
          "--outpost-arn",
          "--volume-id",
          "--tag-specifications",
          "--location",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-snapshot --volume-id vol-1234567890abcdef0 --description \"This is my root volume snapshot\"",
          "aws ec2 create-snapshot --volume-id vol-1234567890abcdef0 --description 'Prod backup' --tag-specifications 'ResourceType=snapshot,Tags=[{Key=purpose,Value=prod},{Key=costcenter,Value=123}]'"
        ]
      },
      "create-snapshots": {
        "options": [
          "--description",
          "--instance-specification",
          "--outpost-arn",
          "--tag-specifications",
          "--dry-run",
          "--copy-tags-from-source",
          "--location",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-snapshots --instance-specification InstanceId=i-1234567890abcdef0 --description \"This is snapshot of a volume from my-instance\"",
          "aws ec2 create-snapshots --instance-specification InstanceId=i-1234567890abcdef0 --copy-tags-from-source volume --description \"This is snapshot of a volume from my-instance\"",
          "aws ec2 create-snapshots --instance-specification InstanceId=i-1234567890abcdef0,ExcludeBootVolume=true",
          "aws ec2 create-snapshots --instance-specification InstanceId=i-1234567890abcdef0 --tag-specifications 'ResourceType=snapshot,Tags=[{Key=Name,Value=backup},{Key=costcenter,Value=123}]'"
        ]
      },
      "create-spot-datafeed-subscription": {
        "options": [
          "--dry-run",
          "--bucket",
          "--prefix",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-spot-datafeed-subscription --bucket amzn-s3-demo-bucket --prefix spot-data-feed"
        ]
      },
      "create-store-image-task": {
        "options": [
          "--image-id",
          "--bucket",
          "--s3-object-tags",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-store-image-task --image-id ami-1234567890abcdef0 --bucket my-ami-bucket"
        ]
      },
      "create-subnet": {
        "options": [
          "--tag-specifications",
          "--availability-zone",
          "--availability-zone-id",
          "--cidr-block",
          "--ipv6-cidr-block",
          "--outpost-arn",
          "--vpc-id",
          "--ipv6-native",
          "--ipv4-ipam-pool-id",
          "--ipv4-netmask-length",
          "--ipv6-ipam-pool-id",
          "--ipv6-netmask-length",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-subnet --vpc-id vpc-081ec835f3EXAMPLE --cidr-block 10.0.0.0/24 --tag-specifications ResourceType=subnet,Tags=[{Key=Name,Value=my-ipv4-only-subnet}]",
          "aws ec2 create-subnet --vpc-id vpc-081ec835f3EXAMPLE --cidr-block 10.0.0.0/24 --ipv6-cidr-block 2600:1f16:cfe:3660::/64 --tag-specifications ResourceType=subnet,Tags=[{Key=Name,Value=my-ipv4-ipv6-subnet}]",
          "aws ec2 create-subnet --vpc-id vpc-081ec835f3EXAMPLE --ipv6-native --ipv6-cidr-block 2600:1f16:115:200::/64 --tag-specifications ResourceType=subnet,Tags=[{Key=Name,Value=my-ipv6-only-subnet}]"
        ]
      },
      "create-subnet-cidr-reservation": {
        "options": [
          "--subnet-id",
          "--cidr",
          "--reservation-type",
          "--description",
          "--dry-run",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-subnet-cidr-reservation --subnet-id subnet-03c51e2eEXAMPLE --reservation-type prefix --cidr 10.1.0.20/26"
        ]
      },
      "create-tags": {
        "options": [
          "--dry-run",
          "--resources",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-tags --resources ami-1234567890abcdef0 --tags Key=Stack,Value=production",
          "aws ec2 create-tags --resources ami-1a2b3c4d i-1234567890abcdef0 --tags Key=webserver,Value= Key=stack,Value=Production",
          "aws ec2 create-tags ^ --resources i-1234567890abcdef0 ^ --tags Key= \"[Group] \",Value=test",
          "aws ec2 create-tags ` --resources i-1234567890abcdef0 ` --tags 'Key= \"[Group] \",Value=test'",
          "aws ec2 create-tags --resources i-1234567890abcdef0 --tags 'Key=\"[Group]\",Value=test'"
        ]
      },
      "create-traffic-mirror-filter": {
        "options": [
          "--description",
          "--tag-specifications",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-traffic-mirror-filter --description 'TCP Filter'"
        ]
      },
      "create-traffic-mirror-filter-rule": {
        "options": [
          "--traffic-mirror-filter-id",
          "--traffic-direction",
          "--rule-number",
          "--rule-action",
          "--destination-port-range",
          "--source-port-range",
          "--protocol",
          "--destination-cidr-block",
          "--source-cidr-block",
          "--description",
          "--dry-run",
          "--client-token",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-traffic-mirror-filter-rule --description 'TCP Rule' --destination-cidr-block 0.0.0.0/0 --protocol 6 --rule-action accept --rule-number 1 --source-cidr-block 0.0.0.0/0 --traffic-direction ingress --traffic-mirror-filter-id tmf-04812ff784b25ae67"
        ]
      },
      "create-traffic-mirror-session": {
        "options": [
          "--network-interface-id",
          "--traffic-mirror-target-id",
          "--traffic-mirror-filter-id",
          "--packet-length",
          "--session-number",
          "--virtual-network-id",
          "--description",
          "--tag-specifications",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-traffic-mirror-session --description 'example session' --traffic-mirror-target-id tmt-07f75d8feeEXAMPLE --network-interface-id eni-070203f901EXAMPLE --session-number 1 --packet-length 25 --traffic-mirror-filter-id tmf-04812ff784EXAMPLE"
        ]
      },
      "create-traffic-mirror-target": {
        "options": [
          "--network-interface-id",
          "--network-load-balancer-arn",
          "--description",
          "--tag-specifications",
          "--dry-run",
          "--client-token",
          "--gateway-load-balancer-endpoint-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-traffic-mirror-target --description 'Example Network Load Balancer Target' --network-load-balancer-arn arn:aws:elasticloadbalancing:us-east-1:111122223333:loadbalancer/net/NLB/7cdec873EXAMPLE",
          "aws ec2 create-traffic-mirror-target --description 'Network interface target' --network-interface-id eni-eni-01f6f631eEXAMPLE"
        ]
      },
      "create-transit-gateway": {
        "options": [
          "--description",
          "--options",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway --description MyTGW --options AmazonSideAsn=64516,AutoAcceptSharedAttachments=enable,DefaultRouteTableAssociation=enable,DefaultRouteTablePropagation=enable,VpnEcmpSupport=enable,DnsSupport=enable"
        ]
      },
      "create-transit-gateway-connect": {
        "options": [
          "--transport-transit-gateway-attachment-id",
          "--options",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-connect --transport-transit-gateway-attachment-id tgw-attach-0a89069f57EXAMPLE --options \"Protocol=gre\""
        ]
      },
      "create-transit-gateway-connect-peer": {
        "options": [
          "--transit-gateway-attachment-id",
          "--transit-gateway-address",
          "--peer-address",
          "--bgp-options",
          "--inside-cidr-blocks",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-connect-peer --transit-gateway-attachment-id tgw-attach-0f0927767cEXAMPLE --peer-address 172.31.1.11 --inside-cidr-blocks 169.254.6.0/29"
        ]
      },
      "create-transit-gateway-multicast-domain": {
        "options": [
          "--transit-gateway-id",
          "--options",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-multicast-domain --transit-gateway-id tgw-0bf0bffefaEXAMPLE --options StaticSourcesSupport=disable,Igmpv2Support=enable",
          "aws ec2 create-transit-gateway-multicast-domain --transit-gateway-id tgw-0bf0bffefaEXAMPLE --options StaticSourcesSupport=enable,Igmpv2Support=disable"
        ]
      },
      "create-transit-gateway-peering-attachment": {
        "options": [
          "--transit-gateway-id",
          "--peer-transit-gateway-id",
          "--peer-account-id",
          "--peer-region",
          "--options",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-peering-attachment --transit-gateway-id tgw-123abc05e04123abc --peer-transit-gateway-id tgw-11223344aabbcc112 --peer-account-id 123456789012 --peer-region us-east-2"
        ]
      },
      "create-transit-gateway-policy-table": {
        "options": [
          "--transit-gateway-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-policy-table --transit-gateway-id tgw-067f8505c18f0bd6e"
        ]
      },
      "create-transit-gateway-prefix-list-reference": {
        "options": [
          "--transit-gateway-route-table-id",
          "--prefix-list-id",
          "--transit-gateway-attachment-id",
          "--blackhole",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-prefix-list-reference --transit-gateway-route-table-id tgw-rtb-0123456789abcd123 --prefix-list-id pl-11111122222222333 --transit-gateway-attachment-id tgw-attach-aaaaaabbbbbb11111"
        ]
      },
      "create-transit-gateway-route": {
        "options": [
          "--destination-cidr-block",
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--blackhole",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-route --destination-cidr-block 10.0.2.0/24 --transit-gateway-route-table-id tgw-rtb-0b6f6aaa01EXAMPLE --transit-gateway-attachment-id tgw-attach-0b5968d3b6EXAMPLE"
        ]
      },
      "create-transit-gateway-route-table": {
        "options": [
          "--transit-gateway-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-route-table --transit-gateway-id tgw-0262a0e521EXAMPLE"
        ]
      },
      "create-transit-gateway-route-table-announcement": {
        "options": [
          "--transit-gateway-route-table-id",
          "--peering-attachment-id",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-transit-gateway-vpc-attachment": {
        "options": [
          "--transit-gateway-id",
          "--vpc-id",
          "--subnet-ids",
          "--options",
          "--tag-specifications",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id tgw-0262a0e521EXAMPLE --vpc-id vpc-07e8ffd50f49335df --subnet-id subnet-0752213d59EXAMPLE",
          "aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id tgw-02f776b1a7EXAMPLE --vpc-id vpc-3EXAMPLE --subnet-ids \"subnet-dEXAMPLE\" \"subnet-6EXAMPLE\""
        ]
      },
      "create-verified-access-endpoint": {
        "options": [
          "--verified-access-group-id",
          "--endpoint-type",
          "--attachment-type",
          "--domain-certificate-arn",
          "--application-domain",
          "--endpoint-domain-prefix",
          "--security-group-ids",
          "--load-balancer-options",
          "--network-interface-options",
          "--description",
          "--policy-document",
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--sse-specification",
          "--rds-options",
          "--cidr-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-verified-access-endpoint --verified-access-group-id vagr-0dbe967baf14b7235 --endpoint-type network-interface --attachment-type vpc --domain-certificate-arn arn:aws:acm:us-east-2:123456789012:certificate/eb065ea0-26f9-4e75-a6ce-0a1a7EXAMPLE --application-domain example.com --endpoint-domain-prefix my-ava-app --security-group-ids sg-004915970c4c8f13a --network-interface-options NetworkInterfaceId=eni-0aec70418c8d87a0f,Protocol=https,Port=443 --tag-specifications ResourceType=verified-access-endpoint,Tags=[{Key=Name,Value=my-va-endpoint}]"
        ]
      },
      "create-verified-access-group": {
        "options": [
          "--verified-access-instance-id",
          "--description",
          "--policy-document",
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--sse-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-verified-access-group --verified-access-instance-id vai-0ce000c0b7643abea --tag-specifications ResourceType=verified-access-group,Tags=[{Key=Name,Value=my-va-group}]"
        ]
      },
      "create-verified-access-instance": {
        "options": [
          "--description",
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--fips-enabled",
          "--cidr-endpoints-custom-sub-domain",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-verified-access-instance --tag-specifications ResourceType=verified-access-instance,Tags=[{Key=Name,Value=my-va-instance}]"
        ]
      },
      "create-verified-access-trust-provider": {
        "options": [
          "--trust-provider-type",
          "--user-trust-provider-type",
          "--device-trust-provider-type",
          "--oidc-options",
          "--device-options",
          "--policy-reference-name",
          "--description",
          "--tag-specifications",
          "--client-token",
          "--dry-run",
          "--sse-specification",
          "--native-application-oidc-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-verified-access-trust-provider --trust-provider-type user --user-trust-provider-type iam-identity-center --policy-reference-name idc --tag-specifications ResourceType=verified-access-trust-provider,Tags=[{Key=Name,Value=my-va-trust-provider}]"
        ]
      },
      "create-volume": {
        "options": [
          "--availability-zone",
          "--encrypted",
          "--iops",
          "--kms-key-id",
          "--outpost-arn",
          "--size",
          "--snapshot-id",
          "--volume-type",
          "--tag-specifications",
          "--multi-attach-enabled",
          "--throughput",
          "--client-token",
          "--volume-initialization-rate",
          "--operator",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-volume --volume-type gp2 --size 80 --availability-zone us-east-1a",
          "aws ec2 create-volume --size 80 --availability-zone us-east-1a",
          "aws ec2 create-volume --volume-type io1 --iops 1000 --snapshot-id snap-066877671789bd71b --availability-zone us-east-1a",
          "aws ec2 create-volume --size 80 --encrypted --availability-zone us-east-1a",
          "aws ec2 create-volume --size 80 --availability-zone us-east-1a"
        ]
      },
      "create-vpc": {
        "options": [
          "--cidr-block",
          "--ipv6-pool",
          "--ipv6-cidr-block",
          "--ipv4-ipam-pool-id",
          "--ipv4-netmask-length",
          "--ipv6-ipam-pool-id",
          "--ipv6-netmask-length",
          "--ipv6-cidr-block-network-border-group",
          "--tag-specifications",
          "--dry-run",
          "--instance-tenancy",
          "--amazon-provided-ipv6-cidr-block",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag-specifications ResourceType=vpc,Tags=[{Key=Name,Value=MyVpc}]",
          "aws ec2 create-vpc --cidr-block 10.0.0.0/16 --instance-tenancy dedicated",
          "aws ec2 create-vpc --cidr-block 10.0.0.0/16 --amazon-provided-ipv6-cidr-block",
          "aws ec2 create-vpc --ipv4-ipam-pool-id ipam-pool-0533048da7d823723 --tag-specifications ResourceType=vpc,Tags='[{Key=Environment,Value=\"Preprod\"},{Key=Owner,Value=\"Build Team\"}]'",
          "aws ec2 create-vpc ^ --ipv4-ipam-pool-id ipam-pool-0533048da7d823723 ^ --tag-specifications ResourceType=vpc,Tags=[{Key=Environment,Value=\"Preprod\"},{Key=Owner,Value=\"Build Team\"}]"
        ]
      },
      "create-vpc-block-public-access-exclusion": {
        "options": [
          "--dry-run",
          "--subnet-id",
          "--vpc-id",
          "--internet-gateway-exclusion-mode",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "create-vpc-endpoint": {
        "options": [
          "--dry-run",
          "--vpc-endpoint-type",
          "--vpc-id",
          "--service-name",
          "--policy-document",
          "--route-table-ids",
          "--subnet-ids",
          "--security-group-ids",
          "--ip-address-type",
          "--dns-options",
          "--client-token",
          "--private-dns-enabled",
          "--tag-specifications",
          "--subnet-configurations",
          "--service-network-arn",
          "--resource-configuration-arn",
          "--service-region",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpc-endpoint --vpc-id vpc-1a2b3c4d --service-name com.amazonaws.us-east-1.s3 --route-table-ids rtb-11aa22bb",
          "aws ec2 create-vpc-endpoint --vpc-id vpc-1a2b3c4d --vpc-endpoint-type Interface --service-name com.amazonaws.us-east-1.s3 --subnet-ids subnet-7b16de0c --security-group-id sg-1a2b3c4d --tag-specifications ResourceType=vpc-endpoint,Tags=[{Key=service,Value=S3}]",
          "aws ec2 create-vpc-endpoint --service-name com.amazonaws.vpce.us-east-1.vpce-svc-123123a1c43abc123 --vpc-endpoint-type GatewayLoadBalancer --vpc-id vpc-111122223333aabbc --subnet-ids subnet-0011aabbcc2233445",
          "aws ec2 create-vpc-endpoint --vpc-endpoint-type Resource --vpc-id vpc-111122223333aabbc --subnet-ids subnet-0011aabbcc2233445 --resource-configuration-arn arn:aws:vpc-lattice-us-east-1:123456789012:resourceconfiguration/rcfg-0123abcde98765432",
          "aws ec2 create-vpc-endpoint --vpc-endpoint-type ServiceNetwork --vpc-id vpc-111122223333aabbc --subnet-ids subnet-0011aabbcc2233445 --service-network-arn arn:aws:vpc-lattice:us-east-1:123456789012:servicenetwork/sn-0101abcd5432abcd0 --security-group-ids sg-0123456789012abcd"
        ]
      },
      "create-vpc-endpoint-connection-notification": {
        "options": [
          "--dry-run",
          "--service-id",
          "--vpc-endpoint-id",
          "--connection-notification-arn",
          "--connection-events",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpc-endpoint-connection-notification --connection-notification-arn arn:aws:sns:us-east-2:123456789012:VpceNotification --connection-events Connect Accept --service-id vpce-svc-1237881c0d25a3abc"
        ]
      },
      "create-vpc-endpoint-service-configuration": {
        "options": [
          "--dry-run",
          "--acceptance-required",
          "--private-dns-name",
          "--network-load-balancer-arns",
          "--gateway-load-balancer-arns",
          "--supported-ip-address-types",
          "--supported-regions",
          "--client-token",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpc-endpoint-service-configuration --network-load-balancer-arns arn:aws:elasticloadbalancing:us-east-1:123456789012:loadbalancer/net/nlb-vpce/e94221227f1ba532 --acceptance-required",
          "aws ec2 create-vpc-endpoint-service-configuration --gateway-load-balancer-arns arn:aws:elasticloadbalancing:us-east-1:123456789012:loadbalancer/gwy/GWLBService/123123123123abcc --no-acceptance-required"
        ]
      },
      "create-vpc-peering-connection": {
        "options": [
          "--peer-region",
          "--tag-specifications",
          "--dry-run",
          "--vpc-id",
          "--peer-vpc-id",
          "--peer-owner-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpc-peering-connection --vpc-id vpc-1a2b3c4d --peer-vpc-id vpc-11122233",
          "aws ec2 create-vpc-peering-connection --vpc-id vpc-1a2b3c4d --peer-vpc-id vpc-11122233 --peer-owner-id 123456789012",
          "aws ec2 create-vpc-peering-connection --vpc-id vpc-1a2b3c4d --peer-vpc-id vpc-11122233 --peer-region us-west-2",
          "aws ec2 create-vpc-peering-connection --vpc-id vpc-1a2b3c4d --peer-vpc-id vpc-11122233 --peer-owner-id 123456789012 --peer-region us-west-2"
        ]
      },
      "create-vpn-connection": {
        "options": [
          "--customer-gateway-id",
          "--type",
          "--vpn-gateway-id",
          "--transit-gateway-id",
          "--tag-specifications",
          "--pre-shared-key-storage",
          "--dry-run",
          "--options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpn-connection --type ipsec.1 --customer-gateway-id cgw-001122334455aabbc --vpn-gateway-id vgw-1a1a1a1a1a1a2b2b2 --tag-specification 'ResourceType=vpn-connection,Tags=[{Key=Name,Value=BGP-VPN}]'",
          "aws ec2 create-vpn-connection --type ipsec.1 --customer-gateway-id cgw-001122334455aabbc --vpn-gateway-id vgw-1a1a1a1a1a1a2b2b2 --options \"{ \"StaticRoutesOnly \":true}\"",
          "aws ec2 create-vpn-connection --type ipsec.1 --customer-gateway-id cgw-001122334455aabbc --vpn-gateway-id vgw-1a1a1a1a1a1a2b2b2 --options TunnelOptions='[{TunnelInsideCidr=169.254.12.0/30,PreSharedKey=ExamplePreSharedKey1},{TunnelInsideCidr=169.254.13.0/30,PreSharedKey=ExamplePreSharedKey2}]'",
          "aws ec2 create-vpn-connection --type ipsec.1 --transit-gateway-id tgw-12312312312312312 --customer-gateway-id cgw-001122334455aabbc --options TunnelInsideIpVersion=ipv6,TunnelOptions=[{StartupAction=start},{StartupAction=start}]"
        ]
      },
      "create-vpn-connection-route": {
        "options": [
          "--destination-cidr-block",
          "--vpn-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpn-connection-route --vpn-connection-id vpn-40f41529 --destination-cidr-block 11.12.0.0/16"
        ]
      },
      "create-vpn-gateway": {
        "options": [
          "--availability-zone",
          "--type",
          "--tag-specifications",
          "--amazon-side-asn",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 create-vpn-gateway --type ipsec.1",
          "aws ec2 create-vpn-gateway --type ipsec.1 --amazon-side-asn 65001"
        ]
      },
      "delete-carrier-gateway": {
        "options": [
          "--carrier-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-carrier-gateway --carrier-gateway-id cagw-0465cdEXAMPLE1111"
        ]
      },
      "delete-client-vpn-endpoint": {
        "options": [
          "--client-vpn-endpoint-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-client-vpn-endpoint --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "delete-client-vpn-route": {
        "options": [
          "--client-vpn-endpoint-id",
          "--target-vpc-subnet-id",
          "--destination-cidr-block",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-client-vpn-route --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --destination-cidr-block 0.0.0.0/0 --target-vpc-subnet-id subnet-0123456789abcabca"
        ]
      },
      "delete-coip-cidr": {
        "options": [
          "--cidr",
          "--coip-pool-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-coip-cidr --cidr 14.0.0.0/24 --coip-pool-id ipv4pool-coip-1234567890abcdefg"
        ]
      },
      "delete-coip-pool": {
        "options": [
          "--coip-pool-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-coip-pool --coip-pool-id ipv4pool-coip-1234567890abcdefg"
        ]
      },
      "delete-customer-gateway": {
        "options": [
          "--customer-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-customer-gateway --customer-gateway-id cgw-0e11f167"
        ]
      },
      "delete-dhcp-options": {
        "options": [
          "--dhcp-options-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-dhcp-options --dhcp-options-id dopt-d9070ebb"
        ]
      },
      "delete-egress-only-internet-gateway": {
        "options": [
          "--dry-run",
          "--egress-only-internet-gateway-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-egress-only-internet-gateway --egress-only-internet-gateway-id eigw-01eadbd45ecd7943f"
        ]
      },
      "delete-fleets": {
        "options": [
          "--dry-run",
          "--fleet-ids",
          "--terminate-instances",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-fleets --fleet-ids fleet-12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE --terminate-instances",
          "aws ec2 delete-fleets --fleet-ids fleet-12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE --no-terminate-instances"
        ]
      },
      "delete-flow-logs": {
        "options": [
          "--dry-run",
          "--flow-log-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-flow-logs --flow-log-id fl-11223344556677889"
        ]
      },
      "delete-fpga-image": {
        "options": [
          "--dry-run",
          "--fpga-image-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-fpga-image --fpga-image-id afi-06b12350a123fbabc"
        ]
      },
      "delete-instance-connect-endpoint": {
        "options": [
          "--dry-run",
          "--instance-connect-endpoint-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-instance-connect-endpoint --instance-connect-endpoint-id eice-03f5e49b83924bbc7"
        ]
      },
      "delete-instance-event-window": {
        "options": [
          "--dry-run",
          "--force-delete",
          "--instance-event-window-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890",
          "aws ec2 delete-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --force-delete"
        ]
      },
      "delete-internet-gateway": {
        "options": [
          "--dry-run",
          "--internet-gateway-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-internet-gateway --internet-gateway-id igw-0d0fb496b3EXAMPLE"
        ]
      },
      "delete-ipam": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--cascade",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-ipam --ipam-id ipam-036486dfa6af58ee0"
        ]
      },
      "delete-ipam-external-resource-verification-token": {
        "options": [
          "--dry-run",
          "--ipam-external-resource-verification-token-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-ipam-pool": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--cascade",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-ipam-pool --ipam-pool-id ipam-pool-050c886a3ca41cd5b --cascade --region us-east-1"
        ]
      },
      "delete-ipam-resource-discovery": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-ipam-resource-discovery --ipam-resource-discovery-id ipam-res-disco-0e39761475298ee0f --region us-east-1"
        ]
      },
      "delete-ipam-scope": {
        "options": [
          "--dry-run",
          "--ipam-scope-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-ipam-scope --ipam-scope-id ipam-scope-01c1ebab2b63bd7e4"
        ]
      },
      "delete-key-pair": {
        "options": [
          "--key-name",
          "--key-pair-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-key-pair --key-name my-key-pair"
        ]
      },
      "delete-launch-template": {
        "options": [
          "--dry-run",
          "--launch-template-id",
          "--launch-template-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-launch-template --launch-template-id lt-0abcd290751193123"
        ]
      },
      "delete-launch-template-versions": {
        "options": [
          "--dry-run",
          "--launch-template-id",
          "--launch-template-name",
          "--versions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-launch-template-versions --launch-template-id lt-0abcd290751193123 --versions 1"
        ]
      },
      "delete-local-gateway-route": {
        "options": [
          "--destination-cidr-block",
          "--local-gateway-route-table-id",
          "--dry-run",
          "--destination-prefix-list-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-local-gateway-route --destination-cidr-block 0.0.0.0/0 --local-gateway-route-table-id lgw-rtb-059615ef7dEXAMPLE"
        ]
      },
      "delete-local-gateway-route-table": {
        "options": [
          "--local-gateway-route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-local-gateway-route-table --local-gateway-route-table-id lgw-rtb-abcdefg1234567890"
        ]
      },
      "delete-local-gateway-route-table-virtual-interface-group-association": {
        "options": [
          "--local-gateway-route-table-virtual-interface-group-association-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-local-gateway-route-table-virtual-interface-group-association --local-gateway-route-table-virtual-interface-group-association-id lgw-vif-grp-assoc-exampleid12345678"
        ]
      },
      "delete-local-gateway-route-table-vpc-association": {
        "options": [
          "--local-gateway-route-table-vpc-association-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-local-gateway-route-table-vpc-association --local-gateway-route-table-vpc-association-id vpc-example0123456789"
        ]
      },
      "delete-local-gateway-virtual-interface": {
        "options": [
          "--local-gateway-virtual-interface-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-local-gateway-virtual-interface-group": {
        "options": [
          "--local-gateway-virtual-interface-group-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-managed-prefix-list": {
        "options": [
          "--dry-run",
          "--prefix-list-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-managed-prefix-list --prefix-list-id pl-0123456abcabcabc1"
        ]
      },
      "delete-nat-gateway": {
        "options": [
          "--dry-run",
          "--nat-gateway-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-nat-gateway --nat-gateway-id nat-04ae55e711cec5680"
        ]
      },
      "delete-network-acl": {
        "options": [
          "--dry-run",
          "--network-acl-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-acl --network-acl-id acl-5fb85d36"
        ]
      },
      "delete-network-acl-entry": {
        "options": [
          "--dry-run",
          "--network-acl-id",
          "--rule-number",
          "--egress",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-acl-entry --network-acl-id acl-5fb85d36 --ingress --rule-number 100"
        ]
      },
      "delete-network-insights-access-scope": {
        "options": [
          "--dry-run",
          "--network-insights-access-scope-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-insights-access-scope --network-insights-access-scope-id nis-123456789abc01234"
        ]
      },
      "delete-network-insights-access-scope-analysis": {
        "options": [
          "--network-insights-access-scope-analysis-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-insights-access-scope-analysis --network-insights-access-scope-analysis-id nisa-01234567891abcdef"
        ]
      },
      "delete-network-insights-analysis": {
        "options": [
          "--dry-run",
          "--network-insights-analysis-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-insights-analysis --network-insights-analysis-id nia-02207aa13eb480c7a"
        ]
      },
      "delete-network-insights-path": {
        "options": [
          "--dry-run",
          "--network-insights-path-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-insights-path --network-insights-path-id nip-0b26f224f1d131fa8"
        ]
      },
      "delete-network-interface": {
        "options": [
          "--dry-run",
          "--network-interface-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-interface --network-interface-id eni-e5aa89a3"
        ]
      },
      "delete-network-interface-permission": {
        "options": [
          "--network-interface-permission-id",
          "--force",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-network-interface-permission --network-interface-permission-id eni-perm-06fd19020ede149ea"
        ]
      },
      "delete-placement-group": {
        "options": [
          "--dry-run",
          "--group-name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-placement-group --group-name my-cluster"
        ]
      },
      "delete-public-ipv4-pool": {
        "options": [
          "--dry-run",
          "--pool-id",
          "--network-border-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-queued-reserved-instances": {
        "options": [
          "--dry-run",
          "--reserved-instances-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-queued-reserved-instances --reserved-instances-ids af9f760e-6f91-4559-85f7-4980eexample"
        ]
      },
      "delete-route": {
        "options": [
          "--destination-prefix-list-id",
          "--dry-run",
          "--route-table-id",
          "--destination-cidr-block",
          "--destination-ipv6-cidr-block",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-route --route-table-id rtb-22574640 --destination-cidr-block 0.0.0.0/0"
        ]
      },
      "delete-route-server": {
        "options": [
          "--route-server-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-route-server-endpoint": {
        "options": [
          "--route-server-endpoint-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-route-server-peer": {
        "options": [
          "--route-server-peer-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-route-table": {
        "options": [
          "--dry-run",
          "--route-table-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-route-table --route-table-id rtb-22574640"
        ]
      },
      "delete-security-group": {
        "options": [
          "--group-id",
          "--group-name",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-security-group --group-name MySecurityGroup",
          "aws ec2 delete-security-group --group-id sg-903004f8"
        ]
      },
      "delete-snapshot": {
        "options": [
          "--snapshot-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-snapshot --snapshot-id snap-1234567890abcdef0"
        ]
      },
      "delete-spot-datafeed-subscription": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-spot-datafeed-subscription"
        ]
      },
      "delete-subnet": {
        "options": [
          "--subnet-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-subnet --subnet-id subnet-9d4a7b6c"
        ]
      },
      "delete-subnet-cidr-reservation": {
        "options": [
          "--subnet-cidr-reservation-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-subnet-cidr-reservation --subnet-cidr-reservation-id scr-044f977c4eEXAMPLE"
        ]
      },
      "delete-tags": {
        "options": [
          "--dry-run",
          "--resources",
          "--tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-tags --resources ami-1234567890abcdef0 --tags Key=Stack,Value=Test",
          "aws ec2 delete-tags --resources i-1234567890abcdef0 --tags Key=purpose",
          "aws ec2 delete-tags --resources i-1234567890abcdef0 --tags Key=Name,Value=",
          "aws ec2 delete-tags --resources i-1234567890abcdef0 ami-1234567890abcdef0 --tags Key=Purpose"
        ]
      },
      "delete-traffic-mirror-filter": {
        "options": [
          "--traffic-mirror-filter-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-traffic-mirror-filter --traffic-mirror-filter-id tmf-0be0b25fcdEXAMPLE"
        ]
      },
      "delete-traffic-mirror-filter-rule": {
        "options": [
          "--traffic-mirror-filter-rule-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-traffic-mirror-filter-rule --traffic-mirror-filter-rule-id tmfr-081f71283bEXAMPLE"
        ]
      },
      "delete-traffic-mirror-session": {
        "options": [
          "--traffic-mirror-session-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-traffic-mirror-session --traffic-mirror-session-id tms-0af3141ce5EXAMPLE"
        ]
      },
      "delete-traffic-mirror-target": {
        "options": [
          "--traffic-mirror-target-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-traffic-mirror-target --traffic-mirror-target-id tmt-060f48ce9EXAMPLE"
        ]
      },
      "delete-transit-gateway": {
        "options": [
          "--transit-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway --transit-gateway-id tgw-01f04542b2EXAMPLE"
        ]
      },
      "delete-transit-gateway-connect": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-connect --transit-gateway-attachment-id tgw-attach-037012e5dcEXAMPLE"
        ]
      },
      "delete-transit-gateway-connect-peer": {
        "options": [
          "--transit-gateway-connect-peer-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-connect-peer --transit-gateway-connect-peer-id tgw-connect-peer-0666adbac4EXAMPLE"
        ]
      },
      "delete-transit-gateway-multicast-domain": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-multicast-domain --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef7EXAMPLE"
        ]
      },
      "delete-transit-gateway-peering-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-peering-attachment --transit-gateway-attachment-id tgw-attach-4455667788aabbccd"
        ]
      },
      "delete-transit-gateway-policy-table": {
        "options": [
          "--transit-gateway-policy-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-policy-table --transit-gateway-policy-table-id tgw-ptb-0a16f134b78668a81"
        ]
      },
      "delete-transit-gateway-prefix-list-reference": {
        "options": [
          "--transit-gateway-route-table-id",
          "--prefix-list-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-prefix-list-reference --transit-gateway-route-table-id tgw-rtb-0123456789abcd123 --prefix-list-id pl-11111122222222333"
        ]
      },
      "delete-transit-gateway-route": {
        "options": [
          "--transit-gateway-route-table-id",
          "--destination-cidr-block",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-route --transit-gateway-route-table-id tgw-rtb-0b6f6aaa01EXAMPLE --destination-cidr-block 10.0.2.0/24"
        ]
      },
      "delete-transit-gateway-route-table": {
        "options": [
          "--transit-gateway-route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-route-table --transit-gateway-route-table-id tgw-rtb-0b6f6aaa01EXAMPLE"
        ]
      },
      "delete-transit-gateway-route-table-announcement": {
        "options": [
          "--transit-gateway-route-table-announcement-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-transit-gateway-vpc-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0d2c54bdbEXAMPLE"
        ]
      },
      "delete-verified-access-endpoint": {
        "options": [
          "--verified-access-endpoint-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-verified-access-endpoint --verified-access-endpoint-id vae-066fac616d4d546f2"
        ]
      },
      "delete-verified-access-group": {
        "options": [
          "--verified-access-group-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-verified-access-group --verified-access-group-id vagr-0dbe967baf14b7235"
        ]
      },
      "delete-verified-access-instance": {
        "options": [
          "--verified-access-instance-id",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-verified-access-instance --verified-access-instance-id vai-0ce000c0b7643abea"
        ]
      },
      "delete-verified-access-trust-provider": {
        "options": [
          "--verified-access-trust-provider-id",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-verified-access-trust-provider --verified-access-trust-provider-id vatp-0bb32de759a3e19e7"
        ]
      },
      "delete-volume": {
        "options": [
          "--volume-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-volume --volume-id vol-049df61146c4d7901"
        ]
      },
      "delete-vpc": {
        "options": [
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpc --vpc-id vpc-a01106c2"
        ]
      },
      "delete-vpc-block-public-access-exclusion": {
        "options": [
          "--dry-run",
          "--exclusion-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "delete-vpc-endpoint-connection-notifications": {
        "options": [
          "--dry-run",
          "--connection-notification-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpc-endpoint-connection-notifications --connection-notification-ids vpce-nfn-008776de7e03f5abc"
        ]
      },
      "delete-vpc-endpoint-service-configurations": {
        "options": [
          "--dry-run",
          "--service-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpc-endpoint-service-configurations --service-ids vpce-svc-03d5ebb7d9579a2b3"
        ]
      },
      "delete-vpc-endpoints": {
        "options": [
          "--dry-run",
          "--vpc-endpoint-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpc-endpoints --vpc-endpoint-ids vpce-aa22bb33 vpce-1a2b3c4d"
        ]
      },
      "delete-vpc-peering-connection": {
        "options": [
          "--dry-run",
          "--vpc-peering-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpc-peering-connection --vpc-peering-connection-id pcx-1a2b3c4d"
        ]
      },
      "delete-vpn-connection": {
        "options": [
          "--vpn-connection-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpn-connection --vpn-connection-id vpn-40f41529"
        ]
      },
      "delete-vpn-connection-route": {
        "options": [
          "--destination-cidr-block",
          "--vpn-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpn-connection-route --vpn-connection-id vpn-40f41529 --destination-cidr-block 11.12.0.0/16"
        ]
      },
      "delete-vpn-gateway": {
        "options": [
          "--vpn-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 delete-vpn-gateway --vpn-gateway-id vgw-9a4cacf3"
        ]
      },
      "deprovision-byoip-cidr": {
        "options": [
          "--cidr",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 deprovision-byoip-cidr --cidr 203.0.113.25/24"
        ]
      },
      "deprovision-ipam-byoasn": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--asn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deprovision-ipam-pool-cidr": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--cidr",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 deprovision-ipam-pool-cidr --ipam-pool-id ipam-pool-02ec043a19bbe5d08 --cidr 11.0.0.0/16",
          "aws ec2 deprovision-ipam-pool-cidr ^ --ipam-pool-id ipam-pool-02ec043a19bbe5d08 ^ --cidr 11.0.0.0/16"
        ]
      },
      "deprovision-public-ipv4-pool-cidr": {
        "options": [
          "--dry-run",
          "--pool-id",
          "--cidr",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "deregister-image": {
        "options": [
          "--image-id",
          "--delete-associated-snapshots",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 deregister-image --image-id ami-4fa54026"
        ]
      },
      "deregister-instance-event-notification-attributes": {
        "options": [
          "--dry-run",
          "--instance-tag-attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 deregister-instance-event-notification-attributes --instance-tag-attribute IncludeAllTagsOfInstance=true",
          "aws ec2 deregister-instance-event-notification-attributes --instance-tag-attribute InstanceTagKeys=\"tag-key2\""
        ]
      },
      "deregister-transit-gateway-multicast-group-members": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--group-ip-address",
          "--network-interface-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 deregister-transit-gateway-multicast-group-members --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef7EXAMPLE --group-ip-address 224.0.1.0 --network-interface-ids eni-0e246d3269EXAMPLE"
        ]
      },
      "deregister-transit-gateway-multicast-group-sources": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--group-ip-address",
          "--network-interface-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-account-attributes": {
        "options": [
          "--dry-run",
          "--attribute-names",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-account-attributes",
          "aws ec2 describe-account-attributes --attribute-names supported-platforms"
        ]
      },
      "describe-address-transfers": {
        "options": [
          "--allocation-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-address-transfers --allocation-ids eipalloc-09ad461b0d03f6aaf"
        ]
      },
      "describe-addresses": {
        "options": [
          "--public-ips",
          "--dry-run",
          "--filters",
          "--allocation-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-addresses",
          "aws ec2 describe-addresses --filters \"Name=domain,Values=vpc\"",
          "aws ec2 describe-addresses --allocation-ids eipalloc-282d9641",
          "aws ec2 describe-addresses --filters \"Name=private-ip-address,Values=10.251.50.12\"",
          "aws ec2 describe-addresses --filters \"Name=domain,Values=standard\""
        ]
      },
      "describe-addresses-attribute": {
        "options": [
          "--allocation-ids",
          "--attribute",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-addresses-attribute --allocation-ids eipalloc-abcdef01234567890 --attribute domain-name",
          "aws ec2 describe-addresses-attribute ^ --allocation-ids eipalloc-abcdef01234567890 ^ --attribute domain-name"
        ]
      },
      "describe-aggregate-id-format": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-aggregate-id-format"
        ]
      },
      "describe-availability-zones": {
        "options": [
          "--zone-names",
          "--zone-ids",
          "--all-availability-zones",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-availability-zones"
        ]
      },
      "describe-aws-network-performance-metric-subscriptions": {
        "options": [
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-aws-network-performance-metric-subscriptions"
        ]
      },
      "describe-bundle-tasks": {
        "options": [
          "--bundle-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-bundle-tasks"
        ]
      },
      "describe-byoip-cidrs": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-byoip-cidrs"
        ]
      },
      "describe-capacity-block-extension-history": {
        "options": [
          "--capacity-reservation-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-capacity-block-extension-offerings": {
        "options": [
          "--dry-run",
          "--capacity-block-extension-duration-hours",
          "--capacity-reservation-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-capacity-block-offerings": {
        "options": [
          "--dry-run",
          "--instance-type",
          "--instance-count",
          "--start-date-range",
          "--end-date-range",
          "--capacity-duration-hours",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-capacity-reservation-billing-requests": {
        "options": [
          "--capacity-reservation-ids",
          "--role",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-capacity-reservation-fleets": {
        "options": [
          "--capacity-reservation-fleet-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-capacity-reservation-fleets --capacity-reservation-fleet-ids crf-abcdef01234567890"
        ]
      },
      "describe-capacity-reservations": {
        "options": [
          "--capacity-reservation-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-capacity-reservations",
          "aws ec2 describe-capacity-reservations --capacity-reservation-ids cr-1234abcd56EXAMPLE"
        ]
      },
      "describe-carrier-gateways": {
        "options": [
          "--carrier-gateway-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-carrier-gateways"
        ]
      },
      "describe-classic-link-instances": {
        "options": [
          "--dry-run",
          "--instance-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-classic-link-instances",
          "aws ec2 describe-classic-link-instances --filter \"Name=vpc-id,Values=vpc-88888888\""
        ]
      },
      "describe-client-vpn-authorization-rules": {
        "options": [
          "--client-vpn-endpoint-id",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-client-vpn-authorization-rules --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "describe-client-vpn-connections": {
        "options": [
          "--client-vpn-endpoint-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-client-vpn-connections --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "describe-client-vpn-endpoints": {
        "options": [
          "--client-vpn-endpoint-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-client-vpn-endpoints"
        ]
      },
      "describe-client-vpn-routes": {
        "options": [
          "--client-vpn-endpoint-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-client-vpn-routes --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "describe-client-vpn-target-networks": {
        "options": [
          "--client-vpn-endpoint-id",
          "--association-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-client-vpn-target-networks --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "describe-coip-pools": {
        "options": [
          "--pool-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-coip-pools"
        ]
      },
      "describe-conversion-tasks": {
        "options": [
          "--dry-run",
          "--conversion-task-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-conversion-tasks --conversion-task-ids import-i-ffvko9js"
        ]
      },
      "describe-customer-gateways": {
        "options": [
          "--customer-gateway-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-customer-gateways",
          "aws ec2 describe-customer-gateways --customer-gateway-ids cgw-0e11f167"
        ]
      },
      "describe-declarative-policies-reports": {
        "options": [
          "--dry-run",
          "--next-token",
          "--max-results",
          "--report-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-dhcp-options": {
        "options": [
          "--dhcp-options-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-dhcp-options",
          "aws ec2 describe-dhcp-options --filters Name=key,Values=domain-name-servers Name=value,Values=example.com --query \"DhcpOptions[*].[DhcpConfigurations,DhcpOptionsId]\""
        ]
      },
      "describe-egress-only-internet-gateways": {
        "options": [
          "--dry-run",
          "--egress-only-internet-gateway-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-egress-only-internet-gateways"
        ]
      },
      "describe-elastic-gpus": {
        "options": [
          "--elastic-gpu-ids",
          "--dry-run",
          "--filters",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-elastic-gpus --elastic-gpu-ids egpu-12345678901234567890abcdefghijkl"
        ]
      },
      "describe-export-image-tasks": {
        "options": [
          "--dry-run",
          "--filters",
          "--export-image-task-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-export-image-tasks --export-image-task-ids export-ami-1234567890abcdef0"
        ]
      },
      "describe-export-tasks": {
        "options": [
          "--filters",
          "--export-task-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-export-tasks --export-task-ids export-i-fh8sjjsq"
        ]
      },
      "describe-fast-launch-images": {
        "options": [
          "--image-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fast-launch-images"
        ]
      },
      "describe-fast-snapshot-restores": {
        "options": [
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fast-snapshot-restores --filters Name=state,Values=disabled",
          "aws ec2 describe-fast-snapshot-restores"
        ]
      },
      "describe-fleet-history": {
        "options": [
          "--dry-run",
          "--event-type",
          "--max-results",
          "--next-token",
          "--fleet-id",
          "--start-time",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fleet-history --fleet-id fleet-12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE --start-time 2020-09-01T00:00:00Z"
        ]
      },
      "describe-fleet-instances": {
        "options": [
          "--dry-run",
          "--max-results",
          "--next-token",
          "--fleet-id",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fleet-instances --fleet-id 12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE"
        ]
      },
      "describe-fleets": {
        "options": [
          "--dry-run",
          "--fleet-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fleets --fleet-ids fleet-12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE"
        ]
      },
      "describe-flow-logs": {
        "options": [
          "--dry-run",
          "--filter",
          "--flow-log-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-flow-logs",
          "aws ec2 describe-flow-logs --filter \"Name=log-group-name,Values=MyFlowLogs\""
        ]
      },
      "describe-fpga-image-attribute": {
        "options": [
          "--dry-run",
          "--fpga-image-id",
          "--attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fpga-image-attribute --fpga-image-id afi-0d123e123bfc85abc --attribute loadPermission"
        ]
      },
      "describe-fpga-images": {
        "options": [
          "--dry-run",
          "--fpga-image-ids",
          "--owners",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-fpga-images --filters Name=owner-id,Values=123456789012"
        ]
      },
      "describe-host-reservation-offerings": {
        "options": [
          "--filter",
          "--max-duration",
          "--min-duration",
          "--offering-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-host-reservation-offerings --filter Name=instance-family,Values=m4"
        ]
      },
      "describe-host-reservations": {
        "options": [
          "--filter",
          "--host-reservation-id-set",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-host-reservations"
        ]
      },
      "describe-hosts": {
        "options": [
          "--host-ids",
          "--filter",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-hosts --filter \"Name=state,Values=available\""
        ]
      },
      "describe-iam-instance-profile-associations": {
        "options": [
          "--association-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-iam-instance-profile-associations"
        ]
      },
      "describe-id-format": {
        "options": [
          "--resource",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-id-format --resource security-group",
          "aws ec2 describe-id-format"
        ]
      },
      "describe-identity-id-format": {
        "options": [
          "--resource",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-identity-id-format --principal-arn arn:aws:iam::123456789012:role/my-iam-role --resource instance",
          "aws ec2 describe-identity-id-format --principal-arn arn:aws:iam::123456789012:user/AdminUser --resource snapshot"
        ]
      },
      "describe-image-attribute": {
        "options": [
          "--attribute",
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-image-attribute --image-id ami-5731123e --attribute launchPermission",
          "aws ec2 describe-image-attribute --image-id ami-5731123e --attribute productCodes"
        ]
      },
      "describe-images": {
        "options": [
          "--executable-users",
          "--image-ids",
          "--owners",
          "--include-deprecated",
          "--include-disabled",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-images --region us-east-1 --image-ids ami-1234567890EXAMPLE",
          "aws ec2 describe-images --owners amazon --filters \"Name=platform,Values=windows\" \"Name=root-device-type,Values=ebs\"",
          "aws ec2 describe-images --filters \"Name=tag:Type,Values=Custom\" --query 'Images[*].[ImageId]' --output text"
        ]
      },
      "describe-import-image-tasks": {
        "options": [
          "--dry-run",
          "--filters",
          "--import-task-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-import-image-tasks --import-task-ids import-ami-1234567890abcdef0"
        ]
      },
      "describe-import-snapshot-tasks": {
        "options": [
          "--dry-run",
          "--filters",
          "--import-task-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-import-snapshot-tasks --import-task-ids import-snap-1234567890abcdef0"
        ]
      },
      "describe-instance-attribute": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-attribute --instance-id i-1234567890abcdef0 --attribute instanceType",
          "aws ec2 describe-instance-attribute --instance-id i-1234567890abcdef0 --attribute disableApiTermination",
          "aws ec2 describe-instance-attribute --instance-id i-1234567890abcdef0 --attribute blockDeviceMapping"
        ]
      },
      "describe-instance-connect-endpoints": {
        "options": [
          "--dry-run",
          "--filters",
          "--instance-connect-endpoint-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-connect-endpoints --region us-east-1 --instance-connect-endpoint-ids eice-0123456789example"
        ]
      },
      "describe-instance-credit-specifications": {
        "options": [
          "--dry-run",
          "--filters",
          "--instance-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-credit-specifications --instance-ids i-1234567890abcdef0"
        ]
      },
      "describe-instance-event-notification-attributes": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-event-notification-attributes"
        ]
      },
      "describe-instance-event-windows": {
        "options": [
          "--dry-run",
          "--instance-event-window-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-event-windows --region us-east-1",
          "aws ec2 describe-instance-event-windows --region us-east-1 --instance-event-window-ids iew-0abcdef1234567890",
          "aws ec2 describe-instance-event-windows --region us-east-1 --filters Name=instance-id,Values=i-1234567890abcdef0 --max-results 100 --next-token <next-token-value>"
        ]
      },
      "describe-instance-image-metadata": {
        "options": [
          "--filters",
          "--instance-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-image-metadata --region us-east-1",
          "aws ec2 describe-instance-image-metadata --region us-east-1 --instance-ids i-1234567890EXAMPLE i-0987654321EXAMPLE",
          "aws ec2 describe-instance-image-metadata --region us-east-1 --filters Name=availability-zone,Values=us-east-1a Name=instance-type,Values=t2.nano,t2.micro"
        ]
      },
      "describe-instance-status": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--filters",
          "--include-all-instances",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-status --instance-ids i-1234567890abcdef0"
        ]
      },
      "describe-instance-topology": {
        "options": [
          "--dry-run",
          "--instance-ids",
          "--group-names",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-topology --region us-west-2"
        ]
      },
      "describe-instance-type-offerings": {
        "options": [
          "--dry-run",
          "--location-type",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-type-offerings",
          "aws ec2 describe-instance-type-offerings --region us-east-2",
          "aws ec2 describe-instance-type-offerings --location-type availability-zone --filters Name=location,Values=us-east-2a --region us-east-2",
          "aws ec2 describe-instance-type-offerings --filters Name=instance-type,Values=c5.xlarge --region us-east-2",
          "aws ec2 describe-instance-type-offerings --filters Name=instance-type,Values=c5* --query \"InstanceTypeOfferings[].InstanceType\" --region us-east-2"
        ]
      },
      "describe-instance-types": {
        "options": [
          "--dry-run",
          "--instance-types",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instance-types --instance-types t2.micro",
          "aws ec2 describe-instance-types --filters Name=hibernation-supported,Values=true --query 'InstanceTypes[*].InstanceType'"
        ]
      },
      "describe-instances": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-instances --instance-ids i-1234567890abcdef0",
          "aws ec2 describe-instances --filters Name=instance-type,Values=m5.large",
          "aws ec2 describe-instances --filters Name=instance-type,Values=t2.micro,t3.micro Name=availability-zone,Values=us-east-2c",
          "aws ec2 describe-instances --filters file://filters.json",
          "aws ec2 describe-instances --filters \"Name=tag-key,Values=Owner\""
        ]
      },
      "describe-internet-gateways": {
        "options": [
          "--dry-run",
          "--internet-gateway-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-internet-gateways --internet-gateway-ids igw-0d0fb496b3EXAMPLE"
        ]
      },
      "describe-ipam-byoasn": {
        "options": [
          "--dry-run",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-ipam-external-resource-verification-tokens": {
        "options": [
          "--dry-run",
          "--filters",
          "--next-token",
          "--max-results",
          "--ipam-external-resource-verification-token-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-ipam-pools": {
        "options": [
          "--dry-run",
          "--filters",
          "--ipam-pool-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipam-pools --filters Name=owner-id,Values=123456789012 Name=ipam-scope-id,Values=ipam-scope-02fc38cd4c48e7d38",
          "aws ec2 describe-ipam-pools ^ --filters Name=owner-id,Values=123456789012 Name=ipam-scope-id,Values=ipam-scope-02fc38cd4c48e7d38"
        ]
      },
      "describe-ipam-resource-discoveries": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipam-resource-discoveries --region us-east-1",
          "aws ec2 describe-ipam-resource-discoveries --query \"IpamResourceDiscoveries[*].IpamResourceDiscoveryId\" --output text"
        ]
      },
      "describe-ipam-resource-discovery-associations": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-association-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipam-resource-discovery-associations --region us-east-1"
        ]
      },
      "describe-ipam-scopes": {
        "options": [
          "--dry-run",
          "--filters",
          "--ipam-scope-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipam-scopes --filters Name=owner-id,Values=123456789012 Name=ipam-id,Values=ipam-08440e7a3acde3908"
        ]
      },
      "describe-ipams": {
        "options": [
          "--dry-run",
          "--filters",
          "--ipam-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipams --filters Name=owner-id,Values=123456789012"
        ]
      },
      "describe-ipv6-pools": {
        "options": [
          "--pool-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-ipv6-pools"
        ]
      },
      "describe-key-pairs": {
        "options": [
          "--key-names",
          "--key-pair-ids",
          "--include-public-key",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-key-pairs --key-names my-key-pair"
        ]
      },
      "describe-launch-template-versions": {
        "options": [
          "--dry-run",
          "--launch-template-id",
          "--launch-template-name",
          "--versions",
          "--min-version",
          "--max-version",
          "--filters",
          "--resolve-alias",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-launch-template-versions --launch-template-id lt-068f72b72934aff71"
        ]
      },
      "describe-launch-templates": {
        "options": [
          "--dry-run",
          "--launch-template-ids",
          "--launch-template-names",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-launch-templates"
        ]
      },
      "describe-local-gateway-route-table-vpc-associations": {
        "options": [
          "--local-gateway-route-table-vpc-association-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-local-gateway-route-table-vpc-associations --local-gateway-route-table-vpc-association-ids lgw-vpc-assoc-0e0f27af15EXAMPLE"
        ]
      },
      "describe-local-gateway-route-tables": {
        "options": [
          "--local-gateway-route-table-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-local-gateway-route-tables"
        ]
      },
      "describe-local-gateway-virtual-interface-groups": {
        "options": [
          "--local-gateway-virtual-interface-group-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-local-gateway-virtual-interface-groups"
        ]
      },
      "describe-local-gateway-virtual-interfaces": {
        "options": [
          "--local-gateway-virtual-interface-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-local-gateway-virtual-interfaces"
        ]
      },
      "describe-local-gateways": {
        "options": [
          "--local-gateway-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-local-gateways"
        ]
      },
      "describe-locked-snapshots": {
        "options": [
          "--filters",
          "--max-results",
          "--next-token",
          "--snapshot-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-locked-snapshots --snapshot-ids snap-0b5e733b4a8df6e0d"
        ]
      },
      "describe-mac-hosts": {
        "options": [
          "--filters",
          "--host-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-mac-modification-tasks": {
        "options": [
          "--dry-run",
          "--filters",
          "--mac-modification-task-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-managed-prefix-lists": {
        "options": [
          "--dry-run",
          "--filters",
          "--prefix-list-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-managed-prefix-lists --filters Name=owner-id,Values=123456789012"
        ]
      },
      "describe-moving-addresses": {
        "options": [
          "--dry-run",
          "--public-ips",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-moving-addresses",
          "aws ec2 describe-moving-addresses --filters Name=moving-status,Values=MovingToVpc"
        ]
      },
      "describe-nat-gateways": {
        "options": [
          "--dry-run",
          "--filter",
          "--nat-gateway-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-nat-gateways --nat-gateway-id nat-01234567890abcdef",
          "aws ec2 describe-nat-gateways --nat-gateway-id nat-1234567890abcdef0"
        ]
      },
      "describe-network-acls": {
        "options": [
          "--dry-run",
          "--network-acl-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-acls"
        ]
      },
      "describe-network-insights-access-scope-analyses": {
        "options": [
          "--network-insights-access-scope-analysis-ids",
          "--network-insights-access-scope-id",
          "--analysis-start-time-begin",
          "--analysis-start-time-end",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-insights-access-scope-analyses --region us-east-1"
        ]
      },
      "describe-network-insights-access-scopes": {
        "options": [
          "--network-insights-access-scope-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-insights-access-scopes --region us-east-1"
        ]
      },
      "describe-network-insights-analyses": {
        "options": [
          "--network-insights-analysis-ids",
          "--network-insights-path-id",
          "--analysis-start-time",
          "--analysis-end-time",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-insights-analyses --network-insights-analysis-ids nia-02207aa13eb480c7a"
        ]
      },
      "describe-network-insights-paths": {
        "options": [
          "--network-insights-path-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-insights-paths --network-insights-path-ids nip-0b26f224f1d131fa8"
        ]
      },
      "describe-network-interface-attribute": {
        "options": [
          "--dry-run",
          "--network-interface-id",
          "--attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-interface-attribute --network-interface-id eni-686ea200 --attribute attachment",
          "aws ec2 describe-network-interface-attribute --network-interface-id eni-686ea200 --attribute description",
          "aws ec2 describe-network-interface-attribute --network-interface-id eni-686ea200 --attribute groupSet",
          "aws ec2 describe-network-interface-attribute --network-interface-id eni-686ea200 --attribute sourceDestCheck"
        ]
      },
      "describe-network-interface-permissions": {
        "options": [
          "--network-interface-permission-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-interface-permissions"
        ]
      },
      "describe-network-interfaces": {
        "options": [
          "--dry-run",
          "--network-interface-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-network-interfaces",
          "aws ec2 describe-network-interfaces --filters Name=tag:Purpose,Values=Prod"
        ]
      },
      "describe-outpost-lags": {
        "options": [
          "--outpost-lag-ids",
          "--filters",
          "--max-results",
          "--next-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-placement-groups": {
        "options": [
          "--group-ids",
          "--dry-run",
          "--group-names",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-placement-groups"
        ]
      },
      "describe-prefix-lists": {
        "options": [
          "--dry-run",
          "--filters",
          "--prefix-list-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-prefix-lists"
        ]
      },
      "describe-principal-id-format": {
        "options": [
          "--dry-run",
          "--resources",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-principal-id-format --resource instance"
        ]
      },
      "describe-public-ipv4-pools": {
        "options": [
          "--pool-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-public-ipv4-pools"
        ]
      },
      "describe-regions": {
        "options": [
          "--region-names",
          "--all-regions",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-regions",
          "aws ec2 describe-regions --filters \"Name=endpoint,Values=*us*\"",
          "aws ec2 describe-regions --all-regions",
          "aws ec2 describe-regions --all-regions --query \"Regions[].{Name:RegionName}\" --output text"
        ]
      },
      "describe-replace-root-volume-tasks": {
        "options": [
          "--replace-root-volume-task-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-replace-root-volume-tasks --replace-root-volume-task-ids replacevol-0111122223333abcd",
          "aws ec2 describe-replace-root-volume-tasks --filters Name=instance-id,Values=i-0123456789abcdefa"
        ]
      },
      "describe-reserved-instances": {
        "options": [
          "--offering-class",
          "--reserved-instances-ids",
          "--dry-run",
          "--filters",
          "--offering-type",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-reserved-instances",
          "aws ec2 describe-reserved-instances --filters Name=duration,Values=94608000 Name=instance-type,Values=t2.micro Name=product-description,Values=Linux/UNIX Name=availability-zone,Values=us-east-1e"
        ]
      },
      "describe-reserved-instances-listings": {
        "options": [
          "--reserved-instances-id",
          "--reserved-instances-listing-id",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-reserved-instances-listings --reserved-instances-listing-id 5ec28771-05ff-4b9b-aa31-9e57dexample"
        ]
      },
      "describe-reserved-instances-modifications": {
        "options": [
          "--reserved-instances-modification-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-reserved-instances-modifications"
        ]
      },
      "describe-reserved-instances-offerings": {
        "options": [
          "--availability-zone",
          "--include-marketplace",
          "--instance-type",
          "--max-duration",
          "--max-instance-count",
          "--min-duration",
          "--offering-class",
          "--product-description",
          "--reserved-instances-offering-ids",
          "--availability-zone-id",
          "--dry-run",
          "--filters",
          "--instance-tenancy",
          "--offering-type",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-reserved-instances-offerings",
          "aws ec2 describe-reserved-instances-offerings --no-include-marketplace --instance-type \"t1.micro\" --product-description \"Windows (Amazon VPC)\" --offering-type \"no upfront\""
        ]
      },
      "describe-route-server-endpoints": {
        "options": [
          "--route-server-endpoint-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-route-server-peers": {
        "options": [
          "--route-server-peer-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-route-servers": {
        "options": [
          "--route-server-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-route-tables": {
        "options": [
          "--dry-run",
          "--route-table-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-route-tables"
        ]
      },
      "describe-scheduled-instance-availability": {
        "options": [
          "--dry-run",
          "--filters",
          "--first-slot-start-time-range",
          "--max-slot-duration-in-hours",
          "--min-slot-duration-in-hours",
          "--recurrence",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-scheduled-instance-availability --recurrence Frequency=Weekly,Interval=1,OccurrenceDays=[1] --first-slot-start-time-range EarliestTime=2016-01-31T00:00:00Z,LatestTime=2016-01-31T04:00:00Z"
        ]
      },
      "describe-scheduled-instances": {
        "options": [
          "--dry-run",
          "--filters",
          "--scheduled-instance-ids",
          "--slot-start-time-range",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-scheduled-instances --scheduled-instance-ids sci-1234-1234-1234-1234-123456789012",
          "aws ec2 describe-scheduled-instances"
        ]
      },
      "describe-security-group-references": {
        "options": [
          "--dry-run",
          "--group-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-security-group-references --group-id sg-bbbbb22222"
        ]
      },
      "describe-security-group-rules": {
        "options": [
          "--filters",
          "--security-group-rule-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-security-group-rules --filters Name=\"group-id\",Values=\"sg-1234567890abcdef0\"",
          "aws ec2 describe-security-group-rules --security-group-rule-ids sgr-cdef01234567890ab"
        ]
      },
      "describe-security-group-vpc-associations": {
        "options": [
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-security-group-vpc-associations --filters Name=group-id,Values=sg-04dbb43907d3f8a78"
        ]
      },
      "describe-security-groups": {
        "options": [
          "--group-ids",
          "--group-names",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-security-groups --group-ids sg-903004f8",
          "aws ec2 describe-security-groups --filters Name=ip-permission.from-port,Values=22 Name=ip-permission.to-port,Values=22 Name=ip-permission.cidr,Values='0.0.0.0/0' --query \"SecurityGroups[*].[GroupName]\" --output text",
          "aws ec2 describe-security-groups --filters Name=group-name,Values=*test* Name=tag:Test,Values=To-delete --query \"SecurityGroups[*].{Name:GroupName,ID:GroupId}\""
        ]
      },
      "describe-service-link-virtual-interfaces": {
        "options": [
          "--service-link-virtual-interface-ids",
          "--filters",
          "--max-results",
          "--next-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-snapshot-attribute": {
        "options": [
          "--attribute",
          "--snapshot-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-snapshot-attribute --snapshot-id snap-01234567890abcedf --attribute createVolumePermission"
        ]
      },
      "describe-snapshot-tier-status": {
        "options": [
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-snapshot-tier-status --filters \"Name=snapshot-id, Values=snap-01234567890abcedf\""
        ]
      },
      "describe-snapshots": {
        "options": [
          "--owner-ids",
          "--restorable-by-user-ids",
          "--snapshot-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-snapshots --snapshot-ids snap-1234567890abcdef0",
          "aws ec2 describe-snapshots --owner-ids self --filters Name=status,Values=pending --query \"Snapshots[*].{ID:SnapshotId,Time:StartTime}\"",
          "aws ec2 describe-snapshots --filters Name=volume-id,Values=049df61146c4d7901 --query \"Snapshots[*].[SnapshotId]\" --output text",
          "aws ec2 describe-snapshots --filters Name=tag:Stack,Values=prod",
          "aws ec2 describe-snapshots --owner-ids 012345678910 --query \"Snapshots[?(StartTime<='2020-03-31')].[SnapshotId]\""
        ]
      },
      "describe-spot-datafeed-subscription": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-datafeed-subscription"
        ]
      },
      "describe-spot-fleet-instances": {
        "options": [
          "--dry-run",
          "--spot-fleet-request-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-fleet-instances --spot-fleet-request-id sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE"
        ]
      },
      "describe-spot-fleet-request-history": {
        "options": [
          "--dry-run",
          "--spot-fleet-request-id",
          "--event-type",
          "--start-time",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-fleet-request-history --spot-fleet-request-id sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE --start-time 2015-05-26T00:00:00Z"
        ]
      },
      "describe-spot-fleet-requests": {
        "options": [
          "--dry-run",
          "--spot-fleet-request-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-fleet-requests",
          "aws ec2 describe-spot-fleet-requests --spot-fleet-request-ids sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE"
        ]
      },
      "describe-spot-instance-requests": {
        "options": [
          "--dry-run",
          "--spot-instance-request-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-instance-requests --spot-instance-request-ids sir-08b93456",
          "aws ec2 describe-spot-instance-requests --filters Name=launch.instance-type,Values=m3.medium Name=launched-availability-zone,Values=us-east-2a --query \"SpotInstanceRequests[*].[InstanceId]\" --output text",
          "aws ec2 describe-spot-instance-requests --filters Name=tag:cost-center,Values=cc123"
        ]
      },
      "describe-spot-price-history": {
        "options": [
          "--dry-run",
          "--start-time",
          "--end-time",
          "--instance-types",
          "--product-descriptions",
          "--filters",
          "--availability-zone",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-spot-price-history --instance-types m1.xlarge --start-time 2014-01-06T07:08:09 --end-time 2014-01-06T08:09:10",
          "aws ec2 describe-spot-price-history --instance-types m1.xlarge --product-description \"Linux/UNIX (Amazon VPC)\" --start-time 2014-01-06T07:08:09 --end-time 2014-01-06T08:09:10"
        ]
      },
      "describe-stale-security-groups": {
        "options": [
          "--dry-run",
          "--vpc-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-stale-security-groups --vpc-id vpc-11223344"
        ]
      },
      "describe-store-image-tasks": {
        "options": [
          "--image-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-store-image-tasks"
        ]
      },
      "describe-subnets": {
        "options": [
          "--filters",
          "--subnet-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-subnets",
          "aws ec2 describe-subnets --filters \"Name=vpc-id,Values=vpc-3EXAMPLE\"",
          "aws ec2 describe-subnets --filters \"Name=tag:CostCenter,Values=123\" --query \"Subnets[*].SubnetId\" --output text"
        ]
      },
      "describe-tags": {
        "options": [
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-tags --filters \"Name=resource-id,Values=i-1234567890abcdef8\"",
          "aws ec2 describe-tags --filters \"Name=resource-type,Values=volume\"",
          "aws ec2 describe-tags",
          "aws ec2 describe-tags --filters Name=key,Values=Stack",
          "aws ec2 describe-tags --filters Name=key,Values=Stack Name=value,Values=Test"
        ]
      },
      "describe-traffic-mirror-filter-rules": {
        "options": [
          "--traffic-mirror-filter-rule-ids",
          "--traffic-mirror-filter-id",
          "--dry-run",
          "--filters",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-traffic-mirror-filters": {
        "options": [
          "--traffic-mirror-filter-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-traffic-mirror-filters"
        ]
      },
      "describe-traffic-mirror-sessions": {
        "options": [
          "--traffic-mirror-session-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-traffic-mirror-sessions"
        ]
      },
      "describe-traffic-mirror-targets": {
        "options": [
          "--traffic-mirror-target-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-traffic-mirror-targets --traffic-mirror-target-ids tmt-0dabe9b0a6EXAMPLE"
        ]
      },
      "describe-transit-gateway-attachments": {
        "options": [
          "--transit-gateway-attachment-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-attachments"
        ]
      },
      "describe-transit-gateway-connect-peers": {
        "options": [
          "--transit-gateway-connect-peer-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-connect-peers --transit-gateway-connect-peer-ids tgw-connect-peer-0666adbac4EXAMPLE"
        ]
      },
      "describe-transit-gateway-connects": {
        "options": [
          "--transit-gateway-attachment-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-connects --transit-gateway-attachment-ids tgw-attach-037012e5dcEXAMPLE"
        ]
      },
      "describe-transit-gateway-multicast-domains": {
        "options": [
          "--transit-gateway-multicast-domain-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-multicast-domains"
        ]
      },
      "describe-transit-gateway-peering-attachments": {
        "options": [
          "--transit-gateway-attachment-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-peering-attachments"
        ]
      },
      "describe-transit-gateway-policy-tables": {
        "options": [
          "--transit-gateway-policy-table-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-policy-tables --transit-gateway-policy-table-ids tgw-ptb-0a16f134b78668a81"
        ]
      },
      "describe-transit-gateway-route-table-announcements": {
        "options": [
          "--transit-gateway-route-table-announcement-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-transit-gateway-route-tables": {
        "options": [
          "--transit-gateway-route-table-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-route-tables"
        ]
      },
      "describe-transit-gateway-vpc-attachments": {
        "options": [
          "--transit-gateway-attachment-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateway-vpc-attachments"
        ]
      },
      "describe-transit-gateways": {
        "options": [
          "--transit-gateway-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-transit-gateways"
        ]
      },
      "describe-trunk-interface-associations": {
        "options": [
          "--association-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-verified-access-endpoints": {
        "options": [
          "--verified-access-endpoint-ids",
          "--verified-access-instance-id",
          "--verified-access-group-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-verified-access-endpoints --verified-access-endpoint-ids vae-066fac616d4d546f2"
        ]
      },
      "describe-verified-access-groups": {
        "options": [
          "--verified-access-group-ids",
          "--verified-access-instance-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-verified-access-groups --verified-access-group-ids vagr-0dbe967baf14b7235"
        ]
      },
      "describe-verified-access-instance-logging-configurations": {
        "options": [
          "--verified-access-instance-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-verified-access-instance-logging-configurations --verified-access-instance-ids vai-0ce000c0b7643abea"
        ]
      },
      "describe-verified-access-instances": {
        "options": [
          "--verified-access-instance-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-verified-access-instances --verified-access-instance-ids vai-0ce000c0b7643abea"
        ]
      },
      "describe-verified-access-trust-providers": {
        "options": [
          "--verified-access-trust-provider-ids",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-verified-access-trust-providers --verified-access-trust-provider-ids vatp-0bb32de759a3e19e7"
        ]
      },
      "describe-volume-attribute": {
        "options": [
          "--attribute",
          "--volume-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-volume-attribute --volume-id vol-049df61146c4d7901 --attribute autoEnableIO"
        ]
      },
      "describe-volume-status": {
        "options": [
          "--volume-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-volume-status --volume-ids vol-1234567890abcdef0",
          "aws ec2 describe-volume-status --filters Name=volume-status.status,Values=impaired"
        ]
      },
      "describe-volumes": {
        "options": [
          "--volume-ids",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-volumes --volume-ids vol-049df61146c4d7901 vol-1234567890abcdef0",
          "aws ec2 describe-volumes --region us-east-1 --filters Name=attachment.instance-id,Values=i-1234567890abcdef0 Name=attachment.delete-on-termination,Values=true",
          "aws ec2 describe-volumes --filters Name=status,Values=available Name=availability-zone,Values=us-east-1a",
          "aws ec2 describe-volumes --filters Name=tag:Name,Values=Test* --query \"Volumes[*].{ID:VolumeId,Tag:Tags}\""
        ]
      },
      "describe-volumes-modifications": {
        "options": [
          "--dry-run",
          "--volume-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-volumes-modifications --volume-ids vol-1234567890abcdef0"
        ]
      },
      "describe-vpc-attribute": {
        "options": [
          "--attribute",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-attribute --vpc-id vpc-a01106c2 --attribute enableDnsSupport",
          "aws ec2 describe-vpc-attribute --vpc-id vpc-a01106c2 --attribute enableDnsHostnames"
        ]
      },
      "describe-vpc-block-public-access-exclusions": {
        "options": [
          "--dry-run",
          "--filters",
          "--exclusion-ids",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-vpc-block-public-access-options": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "describe-vpc-classic-link": {
        "options": [
          "--dry-run",
          "--vpc-ids",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-classic-link --vpc-id vpc-88888888",
          "aws ec2 describe-vpc-classic-link --filter \"Name=is-classic-link-enabled,Values=true\""
        ]
      },
      "describe-vpc-classic-link-dns-support": {
        "options": [
          "--vpc-ids",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-classic-link-dns-support"
        ]
      },
      "describe-vpc-endpoint-associations": {
        "options": [
          "--dry-run",
          "--vpc-endpoint-ids",
          "--filters",
          "--max-results",
          "--next-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-associations"
        ]
      },
      "describe-vpc-endpoint-connection-notifications": {
        "options": [
          "--dry-run",
          "--connection-notification-id",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-connection-notifications"
        ]
      },
      "describe-vpc-endpoint-connections": {
        "options": [
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-connections --filters Name=vpc-endpoint-state,Values=pendingAcceptance"
        ]
      },
      "describe-vpc-endpoint-service-configurations": {
        "options": [
          "--dry-run",
          "--service-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-service-configurations"
        ]
      },
      "describe-vpc-endpoint-service-permissions": {
        "options": [
          "--dry-run",
          "--service-id",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-service-permissions --service-id vpce-svc-03d5ebb7d9579a2b3"
        ]
      },
      "describe-vpc-endpoint-services": {
        "options": [
          "--dry-run",
          "--service-names",
          "--filters",
          "--service-regions",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoint-services",
          "aws ec2 describe-vpc-endpoint-services --filter 'Name=service-type,Values=Interface' Name=service-name,Values=com.amazonaws.us-east-1.s3"
        ]
      },
      "describe-vpc-endpoints": {
        "options": [
          "--dry-run",
          "--vpc-endpoint-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-endpoints"
        ]
      },
      "describe-vpc-peering-connections": {
        "options": [
          "--dry-run",
          "--vpc-peering-connection-ids",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpc-peering-connections",
          "aws ec2 describe-vpc-peering-connections --filters Name=status-code,Values=pending-acceptance",
          "aws ec2 describe-vpc-peering-connections --filters Name=tag:Owner,Values=Finance",
          "aws ec2 describe-vpc-peering-connections --filters Name=requester-vpc-info.vpc-id,Values=vpc-1a2b3c4d"
        ]
      },
      "describe-vpcs": {
        "options": [
          "--filters",
          "--vpc-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpcs",
          "aws ec2 describe-vpcs --vpc-ids vpc-06e4ab6c6cEXAMPLE"
        ]
      },
      "describe-vpn-connections": {
        "options": [
          "--filters",
          "--vpn-connection-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpn-connections",
          "aws ec2 describe-vpn-connections --filters \"Name=state,Values=available\""
        ]
      },
      "describe-vpn-gateways": {
        "options": [
          "--filters",
          "--vpn-gateway-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 describe-vpn-gateways"
        ]
      },
      "detach-classic-link-vpc": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-classic-link-vpc --instance-id i-0598c7d356eba48d7 --vpc-id vpc-88888888"
        ]
      },
      "detach-internet-gateway": {
        "options": [
          "--dry-run",
          "--internet-gateway-id",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-internet-gateway --internet-gateway-id igw-0d0fb496b3EXAMPLE --vpc-id vpc-0a60eb65b4EXAMPLE"
        ]
      },
      "detach-network-interface": {
        "options": [
          "--dry-run",
          "--attachment-id",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-network-interface --attachment-id eni-attach-66c4350a"
        ]
      },
      "detach-verified-access-trust-provider": {
        "options": [
          "--verified-access-instance-id",
          "--verified-access-trust-provider-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-verified-access-trust-provider --verified-access-instance-id vai-0ce000c0b7643abea --verified-access-trust-provider-id vatp-0bb32de759a3e19e7"
        ]
      },
      "detach-volume": {
        "options": [
          "--device",
          "--force",
          "--instance-id",
          "--volume-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-volume --volume-id vol-1234567890abcdef0"
        ]
      },
      "detach-vpn-gateway": {
        "options": [
          "--vpc-id",
          "--vpn-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 detach-vpn-gateway --vpn-gateway-id vgw-9a4cacf3 --vpc-id vpc-a01106c2"
        ]
      },
      "disable-address-transfer": {
        "options": [
          "--allocation-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-address-transfer --allocation-id eipalloc-09ad461b0d03f6aaf"
        ]
      },
      "disable-allowed-images-settings": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disable-aws-network-performance-metric-subscription": {
        "options": [
          "--source",
          "--destination",
          "--metric",
          "--statistic",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-aws-network-performance-metric-subscription --source us-east-1 --destination eu-west-1 --metric aggregate-latency --statistic p50"
        ]
      },
      "disable-ebs-encryption-by-default": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-ebs-encryption-by-default"
        ]
      },
      "disable-fast-launch": {
        "options": [
          "--image-id",
          "--force",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-fast-launch --image-id ami-01234567890abcedf"
        ]
      },
      "disable-fast-snapshot-restores": {
        "options": [
          "--availability-zones",
          "--source-snapshot-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-fast-snapshot-restores --availability-zones us-east-2a --source-snapshot-ids snap-1234567890abcdef0"
        ]
      },
      "disable-image": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-image --image-id ami-1234567890abcdef0"
        ]
      },
      "disable-image-block-public-access": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-image-block-public-access --region us-east-1"
        ]
      },
      "disable-image-deprecation": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-image-deprecation --image-id ami-1234567890abcdef0"
        ]
      },
      "disable-image-deregistration-protection": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-image-deregistration-protection --image-id ami-0b1a928a144a74ec9"
        ]
      },
      "disable-ipam-organization-admin-account": {
        "options": [
          "--dry-run",
          "--delegated-admin-account-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-ipam-organization-admin-account --delegated-admin-account-id 320805250157 --region ap-south-1"
        ]
      },
      "disable-route-server-propagation": {
        "options": [
          "--route-server-id",
          "--route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disable-serial-console-access": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-serial-console-access"
        ]
      },
      "disable-snapshot-block-public-access": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-snapshot-block-public-access"
        ]
      },
      "disable-transit-gateway-route-table-propagation": {
        "options": [
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--transit-gateway-route-table-announcement-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-transit-gateway-route-table-propagation --transit-gateway-route-table-id tgw-rtb-0a823edbdeEXAMPLE --transit-gateway-attachment-id tgw-attach-09b52ccdb5EXAMPLE"
        ]
      },
      "disable-vgw-route-propagation": {
        "options": [
          "--gateway-id",
          "--route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-vgw-route-propagation --route-table-id rtb-22574640 --gateway-id vgw-9a4cacf3"
        ]
      },
      "disable-vpc-classic-link": {
        "options": [
          "--dry-run",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-vpc-classic-link --vpc-id vpc-88888888"
        ]
      },
      "disable-vpc-classic-link-dns-support": {
        "options": [
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disable-vpc-classic-link-dns-support --vpc-id vpc-88888888"
        ]
      },
      "disassociate-address": {
        "options": [
          "--association-id",
          "--public-ip",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-address --public-ip 198.51.100.0",
          "aws ec2 disassociate-address --association-id eipassoc-2bebb745"
        ]
      },
      "disassociate-capacity-reservation-billing-owner": {
        "options": [
          "--dry-run",
          "--capacity-reservation-id",
          "--unused-reservation-billing-owner-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-client-vpn-target-network": {
        "options": [
          "--client-vpn-endpoint-id",
          "--association-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-client-vpn-target-network --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --association-id cvpn-assoc-12312312312312312"
        ]
      },
      "disassociate-enclave-certificate-iam-role": {
        "options": [
          "--certificate-arn",
          "--role-arn",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-iam-instance-profile": {
        "options": [
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-iam-instance-profile --association-id iip-assoc-05020b59952902f5f"
        ]
      },
      "disassociate-instance-event-window": {
        "options": [
          "--dry-run",
          "--instance-event-window-id",
          "--association-target",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target \"InstanceIds=i-1234567890abcdef0,i-0598c7d356eba48d7\"",
          "aws ec2 disassociate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target \"InstanceTags=[{Key=k2,Value=v2},{Key=k1,Value=v1}]\"",
          "aws ec2 disassociate-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --association-target DedicatedHostIds=h-029fa35a02b99801d"
        ]
      },
      "disassociate-ipam-byoasn": {
        "options": [
          "--dry-run",
          "--asn",
          "--cidr",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-ipam-resource-discovery": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-ipam-resource-discovery --ipam-resource-discovery-association-id ipam-res-disco-assoc-04382a6346357cf82 --region us-east-1"
        ]
      },
      "disassociate-nat-gateway-address": {
        "options": [
          "--nat-gateway-id",
          "--association-ids",
          "--max-drain-duration-seconds",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-nat-gateway-address --nat-gateway-id nat-1234567890abcdef0 --association-ids eipassoc-0f96bdca17EXAMPLE"
        ]
      },
      "disassociate-route-server": {
        "options": [
          "--route-server-id",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-route-table": {
        "options": [
          "--dry-run",
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-route-table --association-id rtbassoc-781d0d1a"
        ]
      },
      "disassociate-security-group-vpc": {
        "options": [
          "--group-id",
          "--vpc-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-security-group-vpc --group-id sg-04dbb43907d3f8a78 --vpc-id vpc-0bf4c2739bc05a694"
        ]
      },
      "disassociate-subnet-cidr-block": {
        "options": [
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-subnet-cidr-block --association-id subnet-cidr-assoc-3aa54053"
        ]
      },
      "disassociate-transit-gateway-multicast-domain": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--transit-gateway-attachment-id",
          "--subnet-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-transit-gateway-multicast-domain --transit-gateway-attachment-id tgw-attach-070e571cd1EXAMPLE --subnet-id subnet-000de86e3bEXAMPLE --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef7EXAMPLE"
        ]
      },
      "disassociate-transit-gateway-policy-table": {
        "options": [
          "--transit-gateway-policy-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-transit-gateway-route-table": {
        "options": [
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-transit-gateway-route-table --transit-gateway-route-table-id tgw-rtb-002573ed1eEXAMPLE --transit-gateway-attachment-id tgw-attach-08e0bc912cEXAMPLE"
        ]
      },
      "disassociate-trunk-interface": {
        "options": [
          "--association-id",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "disassociate-vpc-cidr-block": {
        "options": [
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 disassociate-vpc-cidr-block --association-id vpc-cidr-assoc-eca54085",
          "aws ec2 disassociate-vpc-cidr-block --association-id vpc-cidr-assoc-0287ac6b"
        ]
      },
      "enable-address-transfer": {
        "options": [
          "--allocation-id",
          "--transfer-account-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-address-transfer --allocation-id eipalloc-09ad461b0d03f6aaf --transfer-account-id 123456789012"
        ]
      },
      "enable-allowed-images-settings": {
        "options": [
          "--allowed-images-settings-state",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "enable-aws-network-performance-metric-subscription": {
        "options": [
          "--source",
          "--destination",
          "--metric",
          "--statistic",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-aws-network-performance-metric-subscription --source us-east-1 --destination eu-west-1 --metric aggregate-latency --statistic p50"
        ]
      },
      "enable-ebs-encryption-by-default": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-ebs-encryption-by-default"
        ]
      },
      "enable-fast-launch": {
        "options": [
          "--image-id",
          "--resource-type",
          "--snapshot-configuration",
          "--launch-template",
          "--max-parallel-launches",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-fast-launch --image-id ami-01234567890abcedf --max-parallel-launches 6 --resource-type snapshot"
        ]
      },
      "enable-fast-snapshot-restores": {
        "options": [
          "--availability-zones",
          "--source-snapshot-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-fast-snapshot-restores --availability-zones us-east-2a us-east-2b --source-snapshot-ids snap-1234567890abcdef0"
        ]
      },
      "enable-image": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-image --image-id ami-1234567890abcdef0"
        ]
      },
      "enable-image-block-public-access": {
        "options": [
          "--image-block-public-access-state",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-image-block-public-access --region us-east-1 --image-block-public-access-state block-new-sharing"
        ]
      },
      "enable-image-deprecation": {
        "options": [
          "--image-id",
          "--deprecate-at",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-image-deprecation --image-id ami-1234567890abcdef0 --deprecate-at '2022-10-15T13:17:12.000Z'"
        ]
      },
      "enable-image-deregistration-protection": {
        "options": [
          "--image-id",
          "--with-cooldown",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-image-deregistration-protection --image-id ami-0b1a928a144a74ec9"
        ]
      },
      "enable-ipam-organization-admin-account": {
        "options": [
          "--dry-run",
          "--delegated-admin-account-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-ipam-organization-admin-account --delegated-admin-account-id 320805250157"
        ]
      },
      "enable-reachability-analyzer-organization-sharing": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-reachability-analyzer-organization-sharing"
        ]
      },
      "enable-route-server-propagation": {
        "options": [
          "--route-server-id",
          "--route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "enable-serial-console-access": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-serial-console-access"
        ]
      },
      "enable-snapshot-block-public-access": {
        "options": [
          "--state",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-snapshot-block-public-access --state block-all-sharing"
        ]
      },
      "enable-transit-gateway-route-table-propagation": {
        "options": [
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--transit-gateway-route-table-announcement-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-transit-gateway-route-table-propagation --transit-gateway-route-table-id tgw-rtb-0a823edbdeEXAMPLE --transit-gateway-attachment-id tgw-attach-09b52ccdb5EXAMPLE"
        ]
      },
      "enable-vgw-route-propagation": {
        "options": [
          "--gateway-id",
          "--route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-vgw-route-propagation --route-table-id rtb-22574640 --gateway-id vgw-9a4cacf3"
        ]
      },
      "enable-volume-io": {
        "options": [
          "--dry-run",
          "--volume-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-volume-io --volume-id vol-1234567890abcdef0"
        ]
      },
      "enable-vpc-classic-link": {
        "options": [
          "--dry-run",
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-vpc-classic-link --vpc-id vpc-88888888"
        ]
      },
      "enable-vpc-classic-link-dns-support": {
        "options": [
          "--vpc-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 enable-vpc-classic-link-dns-support --vpc-id vpc-88888888"
        ]
      },
      "export-client-vpn-client-certificate-revocation-list": {
        "options": [
          "--client-vpn-endpoint-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 export-client-vpn-client-certificate-revocation-list --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --output text"
        ]
      },
      "export-client-vpn-client-configuration": {
        "options": [
          "--client-vpn-endpoint-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 export-client-vpn-client-configuration --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --output text"
        ]
      },
      "export-image": {
        "options": [
          "--client-token",
          "--description",
          "--disk-image-format",
          "--dry-run",
          "--image-id",
          "--s3-export-location",
          "--role-name",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 export-image --image-id ami-1234567890abcdef0 --disk-image-format VMDK --s3-export-location S3Bucket=my-export-bucket,S3Prefix=exports/"
        ]
      },
      "export-transit-gateway-routes": {
        "options": [
          "--transit-gateway-route-table-id",
          "--filters",
          "--s3-bucket",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "export-verified-access-instance-client-configuration": {
        "options": [
          "--verified-access-instance-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-active-vpn-tunnel-status": {
        "options": [
          "--vpn-connection-id",
          "--vpn-tunnel-outside-ip-address",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-allowed-images-settings": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-associated-enclave-certificate-iam-roles": {
        "options": [
          "--certificate-arn",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-associated-ipv6-pool-cidrs": {
        "options": [
          "--pool-id",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-associated-ipv6-pool-cidrs --pool-id ipv6pool-ec2-012345abc12345abc"
        ]
      },
      "get-aws-network-performance-data": {
        "options": [
          "--data-queries",
          "--start-time",
          "--end-time",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-aws-network-performance-data --start-time 2022-10-26T12:00:00.000Z --end-time 2022-10-26T12:30:00.000Z --data-queries Id=my-query,Source=us-east-1,Destination=eu-west-1,Metric=aggregate-latency,Statistic=p50,Period=five-minutes"
        ]
      },
      "get-capacity-reservation-usage": {
        "options": [
          "--capacity-reservation-id",
          "--next-token",
          "--max-results",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-capacity-reservation-usage --capacity-reservation-id cr-1234abcd56EXAMPLE"
        ]
      },
      "get-coip-pool-usage": {
        "options": [
          "--pool-id",
          "--filters",
          "--max-results",
          "--next-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-coip-pool-usage --pool-id ipv4pool-coip-123a45678bEXAMPLE"
        ]
      },
      "get-console-output": {
        "options": [
          "--instance-id",
          "--latest",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-console-output --instance-id i-1234567890abcdef0",
          "aws ec2 get-console-output --instance-id i-1234567890abcdef0 --latest --output text"
        ]
      },
      "get-console-screenshot": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--wake-up",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-console-screenshot --instance-id i-1234567890abcdef0"
        ]
      },
      "get-declarative-policies-report-summary": {
        "options": [
          "--dry-run",
          "--report-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-default-credit-specification": {
        "options": [
          "--dry-run",
          "--instance-family",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-default-credit-specification --instance-family t2"
        ]
      },
      "get-ebs-default-kms-key-id": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ebs-default-kms-key-id"
        ]
      },
      "get-ebs-encryption-by-default": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ebs-encryption-by-default"
        ]
      },
      "get-flow-logs-integration-template": {
        "options": [
          "--dry-run",
          "--flow-log-id",
          "--config-delivery-s3-destination-arn",
          "--integrate-services",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-flow-logs-integration-template --flow-log-id fl-1234567890abcdef0 --config-delivery-s3-destination-arn arn:aws:s3:::amzn-s3-demo-bucket --integrate-services AthenaIntegrations='[{IntegrationResultS3DestinationArn=arn:aws:s3:::amzn-s3-demo-bucket,PartitionLoadFrequency=none,PartitionStartDate=2021-07-21T00:40:00,PartitionEndDate=2021-07-21T00:42:00},{IntegrationResultS3DestinationArn=arn:aws:s3:::amzn-s3-demo-bucket,PartitionLoadFrequency=none,PartitionStartDate=2021-07-21T00:40:00,PartitionEndDate=2021-07-21T00:42:00}]'",
          "aws ec2 get-flow-logs-integration-template ^ --flow-log-id fl-1234567890abcdef0 ^ --config-delivery-s3-destination-arn arn:aws:s3:::amzn-s3-demo-bucket ^ --integrate-services AthenaIntegrations=[{IntegrationResultS3DestinationArn=arn:aws:s3:::amzn-s3-demo-bucket,PartitionLoadFrequency=none,PartitionStartDate=2021-07-21T00:40:00,PartitionEndDate=2021-07-21T00:42:00},{IntegrationResultS3DestinationArn=arn:aws:s3:::amzn-s3-demo-bucket,PartitionLoadFrequency=none,PartitionStartDate=2021-07-21T00:40:00,PartitionEndDate=2021-07-21T00:42:00}]"
        ]
      },
      "get-groups-for-capacity-reservation": {
        "options": [
          "--capacity-reservation-id",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-groups-for-capacity-reservation --capacity-reservation-id cr-1234abcd56EXAMPLE"
        ]
      },
      "get-host-reservation-purchase-preview": {
        "options": [
          "--host-id-set",
          "--offering-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-host-reservation-purchase-preview --offering-id hro-03f707bf363b6b324 --host-id-set h-013abcd2a00cbd123"
        ]
      },
      "get-image-block-public-access-state": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-image-block-public-access-state --region us-east-1"
        ]
      },
      "get-instance-metadata-defaults": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-instance-tpm-ek-pub": {
        "options": [
          "--instance-id",
          "--key-type",
          "--key-format",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-instance-types-from-instance-requirements": {
        "options": [
          "--dry-run",
          "--architecture-types",
          "--virtualization-types",
          "--instance-requirements",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-instance-types-from-instance-requirements --region us-east-1 --generate-cli-skeleton input > attributes.json",
          "aws ec2 get-instance-types-from-instance-requirements --cli-input-json file://attributes.json --output table"
        ]
      },
      "get-instance-uefi-data": {
        "options": [
          "--instance-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-instance-uefi-data --instance-id i-0123456789example"
        ]
      },
      "get-ipam-address-history": {
        "options": [
          "--dry-run",
          "--cidr",
          "--ipam-scope-id",
          "--vpc-id",
          "--start-time",
          "--end-time",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-address-history --cidr 10.0.0.0/16 --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 --start-time 2021-12-08T01:00:00.000Z --end-time 2021-12-10T01:00:00.000Z",
          "aws ec2 get-ipam-address-history ^ --cidr 10.0.0.0/16 ^ --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 ^ --start-time 2021-12-08T01:00:00.000Z ^ --end-time 2021-12-10T01:00:00.000Z"
        ]
      },
      "get-ipam-discovered-accounts": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-id",
          "--discovery-region",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-discovered-accounts --ipam-resource-discovery-id ipam-res-disco-0365d2977fc1672fe --discovery-region us-east-1"
        ]
      },
      "get-ipam-discovered-public-addresses": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-id",
          "--address-region",
          "--filters",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-discovered-public-addresses --ipam-resource-discovery-id ipam-res-disco-0f4ef577a9f37a162 --address-region us-east-1 --region us-east-1"
        ]
      },
      "get-ipam-discovered-resource-cidrs": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-id",
          "--resource-region",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-discovered-resource-cidrs --ipam-resource-discovery-id ipam-res-disco-0365d2977fc1672fe --resource-region us-east-1"
        ]
      },
      "get-ipam-pool-allocations": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--ipam-pool-allocation-id",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-pool-allocations --ipam-pool-id ipam-pool-0533048da7d823723 --filters Name=ipam-pool-allocation-id,Values=ipam-pool-alloc-0e6186d73999e47389266a5d6991e6220",
          "aws ec2 get-ipam-pool-allocations ^ --ipam-pool-id ipam-pool-0533048da7d823723 ^ --filters Name=ipam-pool-allocation-id,Values=ipam-pool-alloc-0e6186d73999e47389266a5d6991e6220"
        ]
      },
      "get-ipam-pool-cidrs": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--filters",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-pool-cidrs --ipam-pool-id ipam-pool-0533048da7d823723 --filters 'Name=cidr,Values=10.*'",
          "aws ec2 get-ipam-pool-cidrs ^ --ipam-pool-id ipam-pool-0533048da7d823723 ^ --filters Name=cidr,Values=10.*"
        ]
      },
      "get-ipam-resource-cidrs": {
        "options": [
          "--dry-run",
          "--filters",
          "--ipam-scope-id",
          "--ipam-pool-id",
          "--resource-id",
          "--resource-type",
          "--resource-tag",
          "--resource-owner",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-ipam-resource-cidrs --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 --filters Name=management-state,Values=unmanaged",
          "aws ec2 get-ipam-resource-cidrs ^ --ipam-scope-id ipam-scope-02fc38cd4c48e7d38 ^ --filters Name=management-state,Values=unmanaged"
        ]
      },
      "get-launch-template-data": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-launch-template-data --instance-id i-0123d646e8048babc --query 'LaunchTemplateData'"
        ]
      },
      "get-managed-prefix-list-associations": {
        "options": [
          "--dry-run",
          "--prefix-list-id",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-managed-prefix-list-associations --prefix-list-id pl-0123456abcabcabc1"
        ]
      },
      "get-managed-prefix-list-entries": {
        "options": [
          "--dry-run",
          "--prefix-list-id",
          "--target-version",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-managed-prefix-list-entries --prefix-list-id pl-0123456abcabcabc1"
        ]
      },
      "get-network-insights-access-scope-analysis-findings": {
        "options": [
          "--network-insights-access-scope-analysis-id",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-network-insights-access-scope-analysis-findings --region us-east-1 --network-insights-access-scope-analysis-id nis --nis-123456789111"
        ]
      },
      "get-network-insights-access-scope-content": {
        "options": [
          "--network-insights-access-scope-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-network-insights-access-scope-content --region us-east-1 --network-insights-access-scope-id nis-123456789222"
        ]
      },
      "get-password-data": {
        "options": [
          "--instance-id",
          "--dry-run",
          "--priv-launch-key",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-password-data --instance-id i-1234567890abcdef0",
          "aws ec2 get-password-data --instance-id i-1234567890abcdef0 --priv-launch-key C: Keys MyKeyPair.pem"
        ]
      },
      "get-reserved-instances-exchange-quote": {
        "options": [
          "--dry-run",
          "--reserved-instance-ids",
          "--target-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-reserved-instances-exchange-quote --reserved-instance-ids 7b8750c3-397e-4da4-bbcb-a45ebexample --target-configurations OfferingId=6fea5434-b379-434c-b07b-a7abexample"
        ]
      },
      "get-route-server-associations": {
        "options": [
          "--route-server-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-route-server-propagations": {
        "options": [
          "--route-server-id",
          "--route-table-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-route-server-routing-database": {
        "options": [
          "--route-server-id",
          "--next-token",
          "--max-results",
          "--dry-run",
          "--filters",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-security-groups-for-vpc": {
        "options": [
          "--vpc-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-security-groups-for-vpc --vpc-id vpc-6c31a611 --region us-east-1"
        ]
      },
      "get-serial-console-access-status": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-serial-console-access-status"
        ]
      },
      "get-snapshot-block-public-access-state": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-snapshot-block-public-access-state"
        ]
      },
      "get-spot-placement-scores": {
        "options": [
          "--instance-types",
          "--target-capacity",
          "--target-capacity-unit-type",
          "--single-availability-zone",
          "--region-names",
          "--instance-requirements-with-metadata",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-spot-placement-scores --region us-east-1 --generate-cli-skeleton input > attributes.json",
          "aws ec2 get-spot-placement-scores --region us-east-1 --cli-input-json file://attributes.json"
        ]
      },
      "get-subnet-cidr-reservations": {
        "options": [
          "--filters",
          "--subnet-id",
          "--dry-run",
          "--next-token",
          "--max-results",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-subnet-cidr-reservations --subnet-id subnet-03c51e2e6cEXAMPLE"
        ]
      },
      "get-transit-gateway-attachment-propagations": {
        "options": [
          "--transit-gateway-attachment-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-transit-gateway-attachment-propagations --transit-gateway-attachment-id tgw-attach-09fbd47ddfEXAMPLE"
        ]
      },
      "get-transit-gateway-multicast-domain-associations": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-transit-gateway-multicast-domain-associations --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef7EXAMPLE"
        ]
      },
      "get-transit-gateway-policy-table-associations": {
        "options": [
          "--transit-gateway-policy-table-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-transit-gateway-policy-table-entries": {
        "options": [
          "--transit-gateway-policy-table-id",
          "--filters",
          "--max-results",
          "--next-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-transit-gateway-prefix-list-references": {
        "options": [
          "--transit-gateway-route-table-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-transit-gateway-prefix-list-references --transit-gateway-route-table-id tgw-rtb-0123456789abcd123 --filters Name=prefix-list-id,Values=pl-11111122222222333"
        ]
      },
      "get-transit-gateway-route-table-associations": {
        "options": [
          "--transit-gateway-route-table-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-transit-gateway-route-table-associations --transit-gateway-route-table-id tgw-rtb-0a823edbdeEXAMPLE"
        ]
      },
      "get-transit-gateway-route-table-propagations": {
        "options": [
          "--transit-gateway-route-table-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-transit-gateway-route-table-propagations --transit-gateway-route-table-id tgw-rtb-002573ed1eEXAMPLE"
        ]
      },
      "get-verified-access-endpoint-policy": {
        "options": [
          "--verified-access-endpoint-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-verified-access-endpoint-policy --verified-access-endpoint-id vae-066fac616d4d546f2"
        ]
      },
      "get-verified-access-endpoint-targets": {
        "options": [
          "--verified-access-endpoint-id",
          "--max-results",
          "--next-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "get-verified-access-group-policy": {
        "options": [
          "--verified-access-group-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-verified-access-group-policy --verified-access-group-id vagr-0dbe967baf14b7235"
        ]
      },
      "get-vpn-connection-device-sample-configuration": {
        "options": [
          "--vpn-connection-id",
          "--vpn-connection-device-type-id",
          "--internet-key-exchange-version",
          "--sample-type",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-vpn-connection-device-sample-configuration --vpn-connection-id vpn-123456789abc01234 --vpn-connection-device-type-id 5fb390ba"
        ]
      },
      "get-vpn-connection-device-types": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 get-vpn-connection-device-types --query \"VpnConnectionDeviceTypes[?Vendor==`Palo Alto Networks`]\""
        ]
      },
      "get-vpn-tunnel-replacement-status": {
        "options": [
          "--vpn-connection-id",
          "--vpn-tunnel-outside-ip-address",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "help": {
        "options": [],
        "examples": []
      },
      "import-client-vpn-client-certificate-revocation-list": {
        "options": [
          "--client-vpn-endpoint-id",
          "--certificate-revocation-list",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 import-client-vpn-client-certificate-revocation-list --certificate-revocation-list file:///path/to/crl.pem --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde"
        ]
      },
      "import-image": {
        "options": [
          "--architecture",
          "--client-data",
          "--client-token",
          "--description",
          "--disk-containers",
          "--dry-run",
          "--encrypted",
          "--hypervisor",
          "--kms-key-id",
          "--license-type",
          "--platform",
          "--role-name",
          "--license-specifications",
          "--tag-specifications",
          "--usage-operation",
          "--boot-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 import-image --disk-containers Format=ova,UserBucket=\"{S3Bucket=my-import-bucket,S3Key=vms/my-server-vm.ova}\""
        ]
      },
      "import-key-pair": {
        "options": [
          "--tag-specifications",
          "--dry-run",
          "--key-name",
          "--public-key-material",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 import-key-pair --key-name \"my-key\" --public-key-material fileb://~/.ssh/my-key.pub"
        ]
      },
      "import-snapshot": {
        "options": [
          "--client-data",
          "--client-token",
          "--description",
          "--disk-container",
          "--dry-run",
          "--encrypted",
          "--kms-key-id",
          "--role-name",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 import-snapshot --description \"My server VMDK\" --disk-container Format=VMDK,UserBucket={'S3Bucket=my-import-bucket,S3Key=vms/my-server-vm.vmdk'}"
        ]
      },
      "list-images-in-recycle-bin": {
        "options": [
          "--image-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 list-images-in-recycle-bin"
        ]
      },
      "list-snapshots-in-recycle-bin": {
        "options": [
          "--snapshot-ids",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 list-snapshots-in-recycle-bin --snapshot-id snap-01234567890abcdef"
        ]
      },
      "lock-snapshot": {
        "options": [
          "--snapshot-id",
          "--dry-run",
          "--lock-mode",
          "--cool-off-period",
          "--lock-duration",
          "--expiration-date",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 lock-snapshot --snapshot-id snap-0b5e733b4a8df6e0d --lock-mode governance --lock-duration 365",
          "aws ec2 lock-snapshot --snapshot-id snap-0163a8524c5b9901f --lock-mode compliance --cool-off-period 24 --lock-duration 365"
        ]
      },
      "modify-address-attribute": {
        "options": [
          "--allocation-id",
          "--domain-name",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-address-attribute --allocation-id eipalloc-abcdef01234567890 --domain-name example.com",
          "aws ec2 modify-address-attribute ^ --allocation-id eipalloc-abcdef01234567890 ^ --domain-name example.com"
        ]
      },
      "modify-availability-zone-group": {
        "options": [
          "--group-name",
          "--opt-in-status",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-availability-zone-group --group-name us-west-2-lax-1 --opt-in-status opted-in"
        ]
      },
      "modify-capacity-reservation": {
        "options": [
          "--capacity-reservation-id",
          "--instance-count",
          "--end-date",
          "--end-date-type",
          "--accept",
          "--dry-run",
          "--additional-info",
          "--instance-match-criteria",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-capacity-reservation --capacity-reservation-id cr-1234abcd56EXAMPLE --instance-count 5",
          "aws ec2 modify-capacity-reservation --capacity-reservation-id cr-1234abcd56EXAMPLE --end-date-type limited --end-date 2019-08-31T23:59:59Z"
        ]
      },
      "modify-capacity-reservation-fleet": {
        "options": [
          "--capacity-reservation-fleet-id",
          "--total-target-capacity",
          "--end-date",
          "--dry-run",
          "--remove-end-date",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-capacity-reservation-fleet --capacity-reservation-fleet-id crf-01234567890abcedf --total-target-capacity 160",
          "aws ec2 modify-capacity-reservation-fleet --capacity-reservation-fleet-id crf-01234567890abcedf --end-date 2022-07-04T23:59:59.000Z"
        ]
      },
      "modify-client-vpn-endpoint": {
        "options": [
          "--client-vpn-endpoint-id",
          "--server-certificate-arn",
          "--connection-log-options",
          "--dns-servers",
          "--vpn-port",
          "--description",
          "--split-tunnel",
          "--dry-run",
          "--security-group-ids",
          "--vpc-id",
          "--self-service-portal",
          "--client-connect-options",
          "--session-timeout-hours",
          "--client-login-banner-options",
          "--client-route-enforcement-options",
          "--disconnect-on-session-timeout",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-client-vpn-endpoint --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --connection-log-options Enabled=true,CloudwatchLogGroup=ClientVPNLogs"
        ]
      },
      "modify-default-credit-specification": {
        "options": [
          "--dry-run",
          "--instance-family",
          "--cpu-credits",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-default-credit-specification --instance-family t2 --cpu-credits unlimited"
        ]
      },
      "modify-ebs-default-kms-key-id": {
        "options": [
          "--kms-key-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ebs-default-kms-key-id --kms-key-id alias/my-cmk"
        ]
      },
      "modify-fleet": {
        "options": [
          "--dry-run",
          "--excess-capacity-termination-policy",
          "--launch-template-configs",
          "--fleet-id",
          "--target-capacity-specification",
          "--context",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-fleet --fleet-ids fleet-12a34b55-67cd-8ef9-ba9b-9208dEXAMPLE --target-capacity-specification TotalTargetCapacity=5"
        ]
      },
      "modify-fpga-image-attribute": {
        "options": [
          "--dry-run",
          "--fpga-image-id",
          "--attribute",
          "--operation-type",
          "--user-ids",
          "--user-groups",
          "--product-codes",
          "--load-permission",
          "--description",
          "--name",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-fpga-image-attribute --attribute loadPermission --fpga-image-id afi-0d123e123bfc85abc --load-permission Add=[{UserId=123456789012}]"
        ]
      },
      "modify-hosts": {
        "options": [
          "--host-recovery",
          "--instance-type",
          "--instance-family",
          "--host-maintenance",
          "--host-ids",
          "--auto-placement",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-hosts --host-id h-06c2f189b4EXAMPLE --auto-placement on",
          "aws ec2 modify-hosts --host-id h-06c2f189b4EXAMPLE --host-recovery on"
        ]
      },
      "modify-id-format": {
        "options": [
          "--resource",
          "--use-long-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-id-format --resource instance --use-long-ids",
          "aws ec2 modify-id-format --resource instance --no-use-long-ids",
          "aws ec2 modify-id-format --resource all-current --use-long-ids"
        ]
      },
      "modify-identity-id-format": {
        "options": [
          "--resource",
          "--use-long-ids",
          "--principal-arn",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-identity-id-format --principal-arn arn:aws:iam::123456789012:role/EC2Role --resource instance --use-long-ids",
          "aws ec2 modify-identity-id-format --principal-arn arn:aws:iam::123456789012:user/AdminUser --resource volume --use-long-ids",
          "aws ec2 modify-identity-id-format --principal-arn arn:aws:iam::123456789012:user/AdminUser --resource all-current --use-long-ids"
        ]
      },
      "modify-image-attribute": {
        "options": [
          "--attribute",
          "--description",
          "--image-id",
          "--launch-permission",
          "--operation-type",
          "--product-codes",
          "--user-groups",
          "--user-ids",
          "--value",
          "--organization-arns",
          "--organizational-unit-arns",
          "--imds-support",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-image-attribute --image-id ami-5731123e --launch-permission \"Add=[{Group=all}]\"",
          "aws ec2 modify-image-attribute --image-id ami-5731123e --launch-permission \"Remove=[{Group=all}]\"",
          "aws ec2 modify-image-attribute --image-id ami-5731123e --launch-permission \"Add=[{UserId=123456789012}]\"",
          "aws ec2 modify-image-attribute --image-id ami-5731123e --launch-permission \"Remove=[{UserId=123456789012}]\""
        ]
      },
      "modify-instance-attribute": {
        "options": [
          "--source-dest-check",
          "--disable-api-stop",
          "--dry-run",
          "--instance-id",
          "--attribute",
          "--value",
          "--block-device-mappings",
          "--disable-api-termination",
          "--instance-type",
          "--kernel",
          "--ramdisk",
          "--user-data",
          "--instance-initiated-shutdown-behavior",
          "--groups",
          "--ebs-optimized",
          "--sriov-net-support",
          "--ena-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-attribute --instance-id i-1234567890abcdef0 --instance-type \"{ \"Value \": \"m1.small \"}\"",
          "aws ec2 modify-instance-attribute --instance-id i-1234567890abcdef0 --sriov-net-support simple",
          "aws ec2 modify-instance-attribute --instance-id i-1234567890abcdef0 --source-dest-check \"{ \"Value \": true}\"",
          "aws ec2 modify-instance-attribute --instance-id i-1234567890abcdef0 --block-device-mappings \"[{ \"DeviceName \": \"/dev/sda1 \", \"Ebs \":{ \"DeleteOnTermination \":false}}]\"",
          "aws ec2 modify-instance-attribute --instance-id=i-09b5a14dbca622e76 --attribute userData --value fileb://UserData.base64.txt"
        ]
      },
      "modify-instance-capacity-reservation-attributes": {
        "options": [
          "--instance-id",
          "--capacity-reservation-specification",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-capacity-reservation-attributes --instance-id i-EXAMPLE8765abcd4e --capacity-reservation-specification 'CapacityReservationTarget={CapacityReservationId= cr-1234abcd56EXAMPLE }'",
          "aws ec2 modify-instance-capacity-reservation-attributes --instance-id i-EXAMPLE8765abcd4e --capacity-reservation-specification 'CapacityReservationPreference=open'"
        ]
      },
      "modify-instance-cpu-options": {
        "options": [
          "--instance-id",
          "--core-count",
          "--threads-per-core",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-instance-credit-specification": {
        "options": [
          "--dry-run",
          "--client-token",
          "--instance-credit-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-credit-specification --instance-credit-specification \"InstanceId=i-1234567890abcdef0,CpuCredits=unlimited\""
        ]
      },
      "modify-instance-event-start-time": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--instance-event-id",
          "--not-before",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-event-start-time --instance-id i-1234567890abcdef0 --instance-event-id instance-event-0abcdef1234567890 --not-before 2019-03-25T10:00:00.000"
        ]
      },
      "modify-instance-event-window": {
        "options": [
          "--dry-run",
          "--name",
          "--instance-event-window-id",
          "--time-ranges",
          "--cron-expression",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --time-range StartWeekDay=monday,StartHour=2,EndWeekDay=wednesday,EndHour=8",
          "aws ec2 modify-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --time-range '[{\"StartWeekDay\": \"monday\", \"StartHour\": 2, \"EndWeekDay\": \"wednesday\", \"EndHour\": 8}, {\"StartWeekDay\": \"thursday\", \"StartHour\": 2, \"EndWeekDay\": \"friday\", \"EndHour\": 8}]'",
          "aws ec2 modify-instance-event-window --region us-east-1 --instance-event-window-id iew-0abcdef1234567890 --cron-expression \"* 21-23 * * 2,3\""
        ]
      },
      "modify-instance-maintenance-options": {
        "options": [
          "--instance-id",
          "--auto-recovery",
          "--reboot-migration",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-maintenance-options --instance-id i-0abcdef1234567890 --auto-recovery disabled",
          "aws ec2 modify-instance-maintenance-options --instance-id i-0abcdef1234567890 --auto-recovery default"
        ]
      },
      "modify-instance-metadata-defaults": {
        "options": [
          "--http-tokens",
          "--http-put-response-hop-limit",
          "--http-endpoint",
          "--instance-metadata-tags",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-instance-metadata-options": {
        "options": [
          "--instance-id",
          "--http-tokens",
          "--http-put-response-hop-limit",
          "--http-endpoint",
          "--dry-run",
          "--http-protocol-ipv6",
          "--instance-metadata-tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-metadata-options --instance-id i-1234567898abcdef0 --http-tokens required --http-endpoint enabled",
          "aws ec2 modify-instance-metadata-options --instance-id i-1234567898abcdef0 --http-endpoint disabled",
          "aws ec2 modify-instance-metadata-options --instance-id i-1234567898abcdef0 --http-protocol-ipv6 enabled --http-endpoint enabled"
        ]
      },
      "modify-instance-network-performance-options": {
        "options": [
          "--instance-id",
          "--bandwidth-weighting",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-instance-placement": {
        "options": [
          "--group-name",
          "--partition-number",
          "--host-resource-group-arn",
          "--group-id",
          "--instance-id",
          "--tenancy",
          "--affinity",
          "--host-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-instance-placement --instance-id i-0e6ddf6187EXAMPLE --affinity default",
          "aws ec2 modify-instance-placement --instance-id i-0e6ddf6187EXAMPLE --affinity host --host-id i-0e6ddf6187EXAMPLE",
          "aws ec2 stop-instances --instance-ids i-0123a456700123456",
          "aws ec2 modify-instance-placement --instance-id i-0123a456700123456 --group-name MySpreadGroup",
          "aws ec2 start-instances --instance-ids i-0123a456700123456"
        ]
      },
      "modify-ipam": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--description",
          "--add-operating-regions",
          "--remove-operating-regions",
          "--tier",
          "--enable-private-gua",
          "--metered-account",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ipam --ipam-id ipam-08440e7a3acde3908 --add-operating-regions RegionName=us-west-2",
          "aws ec2 modify-ipam ^ --ipam-id ipam-08440e7a3acde3908 ^ --add-operating-regions RegionName=us-west-2"
        ]
      },
      "modify-ipam-pool": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--description",
          "--auto-import",
          "--allocation-min-netmask-length",
          "--allocation-max-netmask-length",
          "--allocation-default-netmask-length",
          "--clear-allocation-default-netmask-length",
          "--add-allocation-resource-tags",
          "--remove-allocation-resource-tags",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ipam-pool --ipam-pool-id ipam-pool-0533048da7d823723 --add-allocation-resource-tags \"Key=Owner,Value=Build Team\" --clear-allocation-default-netmask-length --allocation-min-netmask-length 14",
          "aws ec2 modify-ipam-pool ^ --ipam-pool-id ipam-pool-0533048da7d823723 ^ --add-allocation-resource-tags \"Key=Owner,Value=Build Team\" ^ --clear-allocation-default-netmask-length ^ --allocation-min-netmask-length 14"
        ]
      },
      "modify-ipam-resource-cidr": {
        "options": [
          "--dry-run",
          "--resource-id",
          "--resource-cidr",
          "--resource-region",
          "--current-ipam-scope-id",
          "--destination-ipam-scope-id",
          "--monitored",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ipam-resource-cidr --current-ipam-scope-id ipam-scope-02fc38cd4c48e7d38 --destination-ipam-scope-id ipam-scope-0da34c61fd189a141 --resource-id vpc-010e1791024eb0af9 --resource-cidr 10.0.1.0/24 --resource-region us-east-1 --monitored",
          "aws ec2 modify-ipam-resource-cidr ^ --current-ipam-scope-id ipam-scope-02fc38cd4c48e7d38 ^ --destination-ipam-scope-id ipam-scope-0da34c61fd189a141 ^ --resource-id vpc-010e1791024eb0af9 ^ --resource-cidr 10.0.1.0/24 ^ --resource-region us-east-1 ^ --monitored"
        ]
      },
      "modify-ipam-resource-discovery": {
        "options": [
          "--dry-run",
          "--ipam-resource-discovery-id",
          "--description",
          "--add-operating-regions",
          "--remove-operating-regions",
          "--add-organizational-unit-exclusions",
          "--remove-organizational-unit-exclusions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ipam-resource-discovery --ipam-resource-discovery-id ipam-res-disco-0f4ef577a9f37a162 --add-operating-regions RegionName='us-west-1' --remove-operating-regions RegionName='us-east-2' --region us-east-1"
        ]
      },
      "modify-ipam-scope": {
        "options": [
          "--dry-run",
          "--ipam-scope-id",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-ipam-scope --ipam-scope-id ipam-scope-0d3539a30b57dcdd1 --description example --region us-east-1"
        ]
      },
      "modify-launch-template": {
        "options": [
          "--dry-run",
          "--client-token",
          "--launch-template-id",
          "--launch-template-name",
          "--default-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-launch-template --launch-template-id lt-0abcd290751193123 --default-version 2"
        ]
      },
      "modify-local-gateway-route": {
        "options": [
          "--destination-cidr-block",
          "--local-gateway-route-table-id",
          "--local-gateway-virtual-interface-group-id",
          "--network-interface-id",
          "--dry-run",
          "--destination-prefix-list-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-managed-prefix-list": {
        "options": [
          "--dry-run",
          "--prefix-list-id",
          "--current-version",
          "--prefix-list-name",
          "--add-entries",
          "--remove-entries",
          "--max-entries",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-managed-prefix-list --prefix-list-id pl-0123456abcabcabc1 --add-entries Cidr=10.1.0.0/16,Description=vpc-c --current-version 1"
        ]
      },
      "modify-network-interface-attribute": {
        "options": [
          "--ena-srd-specification",
          "--enable-primary-ipv6",
          "--connection-tracking-specification",
          "--associate-public-ip-address",
          "--associated-subnet-ids",
          "--dry-run",
          "--network-interface-id",
          "--description",
          "--source-dest-check",
          "--groups",
          "--attachment",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-network-interface-attribute --network-interface-id eni-686ea200 --attachment AttachmentId=eni-attach-43348162,DeleteOnTermination=false",
          "aws ec2 modify-network-interface-attribute --network-interface-id eni-686ea200 --description \"My description\"",
          "aws ec2 modify-network-interface-attribute --network-interface-id eni-686ea200 --groups sg-903004f8 sg-1a2b3c4d",
          "aws ec2 modify-network-interface-attribute --network-interface-id eni-686ea200 --no-source-dest-check"
        ]
      },
      "modify-private-dns-name-options": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--private-dns-hostname-type",
          "--enable-resource-name-dns-a-record",
          "--enable-resource-name-dns-aaaa-record",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-private-dns-name-options --instance-id i-1234567890abcdef0 --no-enable-resource-name-dns-a-record"
        ]
      },
      "modify-public-ip-dns-name-options": {
        "options": [
          "--network-interface-id",
          "--hostname-type",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-reserved-instances": {
        "options": [
          "--reserved-instances-ids",
          "--client-token",
          "--target-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-reserved-instances --reserved-instances-ids b847fa93-e282-4f55-b59a-1342f5bd7c02 --target-configurations AvailabilityZone=us-west-1c,Platform=EC2-Classic,InstanceCount=10",
          "aws ec2 modify-reserved-instances --reserved-instances-ids f127bd27-edb7-44c9-a0eb-0d7e09259af0 --target-configurations AvailabilityZone=us-west-1c,Platform=EC2-VPC,InstanceCount=5",
          "aws ec2 modify-reserved-instances --reserved-instances-ids 1ba8e2e3-3556-4264-949e-63ee671405a9 --target-configurations AvailabilityZone=us-west-1c,Platform=EC2-Classic,InstanceCount=2,InstanceType=m1.large AvailabilityZone=us-west-1c,Platform=EC2-Classic,InstanceCount=1,InstanceType=m1.medium"
        ]
      },
      "modify-route-server": {
        "options": [
          "--route-server-id",
          "--persist-routes",
          "--persist-routes-duration",
          "--sns-notifications-enabled",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-security-group-rules": {
        "options": [
          "--group-id",
          "--security-group-rules",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-security-group-rules --group-id sg-1234567890abcdef0 --security-group-rules SecurityGroupRuleId=sgr-abcdef01234567890,SecurityGroupRule='{Description=test,IpProtocol=-1,CidrIpv4=0.0.0.0/0}'"
        ]
      },
      "modify-snapshot-attribute": {
        "options": [
          "--attribute",
          "--create-volume-permission",
          "--group-names",
          "--operation-type",
          "--snapshot-id",
          "--user-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-snapshot-attribute --snapshot-id snap-1234567890abcdef0 --attribute createVolumePermission --operation-type remove --user-ids 123456789012",
          "aws ec2 modify-snapshot-attribute --snapshot-id snap-1234567890abcdef0 --attribute createVolumePermission --operation-type add --group-names all"
        ]
      },
      "modify-snapshot-tier": {
        "options": [
          "--snapshot-id",
          "--storage-tier",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-snapshot-tier --snapshot-id snap-01234567890abcedf --storage-tier archive"
        ]
      },
      "modify-spot-fleet-request": {
        "options": [
          "--launch-template-configs",
          "--on-demand-target-capacity",
          "--context",
          "--spot-fleet-request-id",
          "--target-capacity",
          "--excess-capacity-termination-policy",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-spot-fleet-request --target-capacity 20 --spot-fleet-request-id sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE",
          "aws ec2 modify-spot-fleet-request --target-capacity 10 --excess-capacity-termination-policy NoTermination --spot-fleet-request-ids sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE"
        ]
      },
      "modify-subnet-attribute": {
        "options": [
          "--assign-ipv6-address-on-creation",
          "--map-public-ip-on-launch",
          "--subnet-id",
          "--map-customer-owned-ip-on-launch",
          "--customer-owned-ipv4-pool",
          "--enable-dns64",
          "--private-dns-hostname-type-on-launch",
          "--enable-resource-name-dns-a-record-on-launch",
          "--enable-resource-name-dns-aaaa-record-on-launch",
          "--enable-lni-at-device-index",
          "--disable-lni-at-device-index",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-subnet-attribute --subnet-id subnet-1a2b3c4d --map-public-ip-on-launch",
          "aws ec2 modify-subnet-attribute --subnet-id subnet-1a2b3c4d --assign-ipv6-address-on-creation"
        ]
      },
      "modify-traffic-mirror-filter-network-services": {
        "options": [
          "--traffic-mirror-filter-id",
          "--add-network-services",
          "--remove-network-services",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-traffic-mirror-filter-network-services --traffic-mirror-filter-id tmf-04812ff784EXAMPLE --add-network-service amazon-dns"
        ]
      },
      "modify-traffic-mirror-filter-rule": {
        "options": [
          "--traffic-mirror-filter-rule-id",
          "--traffic-direction",
          "--rule-number",
          "--rule-action",
          "--destination-port-range",
          "--source-port-range",
          "--protocol",
          "--destination-cidr-block",
          "--source-cidr-block",
          "--description",
          "--remove-fields",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-traffic-mirror-filter-rule --traffic-mirror-filter-rule-id tmfr-0ca76e0e08EXAMPLE --description \"TCP Rule\""
        ]
      },
      "modify-traffic-mirror-session": {
        "options": [
          "--traffic-mirror-session-id",
          "--traffic-mirror-target-id",
          "--traffic-mirror-filter-id",
          "--packet-length",
          "--session-number",
          "--virtual-network-id",
          "--description",
          "--remove-fields",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-traffic-mirror-session --description \"Change packet length\" --traffic-mirror-session-id tms-08a33b1214EXAMPLE --remove-fields \"packet-length\""
        ]
      },
      "modify-transit-gateway": {
        "options": [
          "--transit-gateway-id",
          "--description",
          "--options",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-transit-gateway --transit-gateway-id tgw-111111222222aaaaa --options VpnEcmpSupport=enable"
        ]
      },
      "modify-transit-gateway-prefix-list-reference": {
        "options": [
          "--transit-gateway-route-table-id",
          "--prefix-list-id",
          "--transit-gateway-attachment-id",
          "--blackhole",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-transit-gateway-prefix-list-reference --transit-gateway-route-table-id tgw-rtb-0123456789abcd123 --prefix-list-id pl-11111122222222333 --transit-gateway-attachment-id tgw-attach-aabbccddaabbccaab"
        ]
      },
      "modify-transit-gateway-vpc-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--add-subnet-ids",
          "--remove-subnet-ids",
          "--options",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-09fbd47ddfEXAMPLE --add-subnet-ids subnet-0e51f45802EXAMPLE"
        ]
      },
      "modify-verified-access-endpoint": {
        "options": [
          "--verified-access-endpoint-id",
          "--verified-access-group-id",
          "--load-balancer-options",
          "--network-interface-options",
          "--description",
          "--client-token",
          "--dry-run",
          "--rds-options",
          "--cidr-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-endpoint --verified-access-endpoint-id vae-066fac616d4d546f2 --description 'Testing Verified Access'"
        ]
      },
      "modify-verified-access-endpoint-policy": {
        "options": [
          "--verified-access-endpoint-id",
          "--policy-enabled",
          "--policy-document",
          "--client-token",
          "--dry-run",
          "--sse-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-endpoint-policy --verified-access-endpoint-id vae-066fac616d4d546f2 --policy-enabled --policy-document file://policy.txt"
        ]
      },
      "modify-verified-access-group": {
        "options": [
          "--verified-access-group-id",
          "--verified-access-instance-id",
          "--description",
          "--client-token",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-group --verified-access-group-id vagr-0dbe967baf14b7235 --description \"Testing Verified Access\""
        ]
      },
      "modify-verified-access-group-policy": {
        "options": [
          "--verified-access-group-id",
          "--policy-enabled",
          "--policy-document",
          "--client-token",
          "--dry-run",
          "--sse-specification",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-group-policy --verified-access-group-id vagr-0dbe967baf14b7235 --policy-enabled --policy-document file://policy.txt"
        ]
      },
      "modify-verified-access-instance": {
        "options": [
          "--verified-access-instance-id",
          "--description",
          "--dry-run",
          "--client-token",
          "--cidr-endpoints-custom-sub-domain",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-instance --verified-access-instance-id vai-0ce000c0b7643abea --description \"Testing Verified Access\""
        ]
      },
      "modify-verified-access-instance-logging-configuration": {
        "options": [
          "--verified-access-instance-id",
          "--access-logs",
          "--dry-run",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-instance-logging-configuration --verified-access-instance-id vai-0ce000c0b7643abea --access-logs CloudWatchLogs={Enabled=true,LogGroup=my-log-group}"
        ]
      },
      "modify-verified-access-trust-provider": {
        "options": [
          "--verified-access-trust-provider-id",
          "--oidc-options",
          "--device-options",
          "--description",
          "--dry-run",
          "--client-token",
          "--sse-specification",
          "--native-application-oidc-options",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-verified-access-trust-provider --verified-access-trust-provider-id vatp-0bb32de759a3e19e7 --description \"Testing Verified Access\""
        ]
      },
      "modify-volume": {
        "options": [
          "--dry-run",
          "--volume-id",
          "--size",
          "--volume-type",
          "--iops",
          "--throughput",
          "--multi-attach-enabled",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-volume --size 150 --volume-id vol-1234567890abcdef0",
          "aws ec2 modify-volume --volume-type io1 --iops 10000 --size 350 --volume-id vol-1234567890abcdef0"
        ]
      },
      "modify-volume-attribute": {
        "options": [
          "--auto-enable-io",
          "--volume-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-volume-attribute --volume-id vol-1234567890abcdef0 --auto-enable-io"
        ]
      },
      "modify-vpc-attribute": {
        "options": [
          "--enable-dns-hostnames",
          "--enable-dns-support",
          "--vpc-id",
          "--enable-network-address-usage-metrics",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-attribute --vpc-id vpc-a01106c2 --enable-dns-support \"{ \"Value \":false}\"",
          "aws ec2 modify-vpc-attribute --vpc-id vpc-a01106c2 --enable-dns-hostnames \"{ \"Value \":false}\""
        ]
      },
      "modify-vpc-block-public-access-exclusion": {
        "options": [
          "--dry-run",
          "--exclusion-id",
          "--internet-gateway-exclusion-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-vpc-block-public-access-options": {
        "options": [
          "--dry-run",
          "--internet-gateway-block-mode",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "modify-vpc-endpoint": {
        "options": [
          "--dry-run",
          "--vpc-endpoint-id",
          "--reset-policy",
          "--policy-document",
          "--add-route-table-ids",
          "--remove-route-table-ids",
          "--add-subnet-ids",
          "--remove-subnet-ids",
          "--add-security-group-ids",
          "--remove-security-group-ids",
          "--ip-address-type",
          "--dns-options",
          "--private-dns-enabled",
          "--subnet-configurations",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-endpoint --vpc-endpoint-id vpce-1a2b3c4d --add-route-table-ids rtb-aaa222bb --reset-policy",
          "aws ec2 modify-vpc-endpoint --vpc-endpoint-id vpce-0fe5b17a0707d6fa5 --add-subnet-id subnet-d6fcaa8d"
        ]
      },
      "modify-vpc-endpoint-connection-notification": {
        "options": [
          "--dry-run",
          "--connection-notification-id",
          "--connection-notification-arn",
          "--connection-events",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-endpoint-connection-notification --connection-notification-id vpce-nfn-008776de7e03f5abc --connection-events Accept Reject --connection-notification-arn arn:aws:sns:us-east-2:123456789012:mytopic"
        ]
      },
      "modify-vpc-endpoint-service-configuration": {
        "options": [
          "--dry-run",
          "--service-id",
          "--private-dns-name",
          "--remove-private-dns-name",
          "--acceptance-required",
          "--add-network-load-balancer-arns",
          "--remove-network-load-balancer-arns",
          "--add-gateway-load-balancer-arns",
          "--remove-gateway-load-balancer-arns",
          "--add-supported-ip-address-types",
          "--remove-supported-ip-address-types",
          "--add-supported-regions",
          "--remove-supported-regions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-endpoint-service-configuration --service-id vpce-svc-09222513e6e77dc86 --no-acceptance-required"
        ]
      },
      "modify-vpc-endpoint-service-payer-responsibility": {
        "options": [
          "--dry-run",
          "--service-id",
          "--payer-responsibility",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-endpoint-service-payer-responsibility --service-id vpce-svc-071afff70666e61e0 --payer-responsibility ServiceOwner"
        ]
      },
      "modify-vpc-endpoint-service-permissions": {
        "options": [
          "--dry-run",
          "--service-id",
          "--add-allowed-principals",
          "--remove-allowed-principals",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-endpoint-service-permissions --service-id vpce-svc-03d5ebb7d9579a2b3 --add-allowed-principals '[\"arn:aws:iam::123456789012:root\"]'",
          "aws ec2 modify-vpc-endpoint-service-permissions --service-id vpce-svc-03d5ebb7d9579a2b3 --add-allowed-principals '[\"arn:aws:iam::123456789012:user/admin\"]'"
        ]
      },
      "modify-vpc-peering-connection-options": {
        "options": [
          "--accepter-peering-connection-options",
          "--dry-run",
          "--requester-peering-connection-options",
          "--vpc-peering-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-peering-connection-options --vpc-peering-connection-id pcx-aaaabbbb --requester-peering-connection-options AllowEgressFromLocalClassicLinkToRemoteVpc=true",
          "aws ec2 modify-vpc-peering-connection-options --vpc-peering-connection-id pcx-aaaabbbb --accepter-peering-connection-options AllowEgressFromLocalVpcToRemoteClassicLink=true",
          "aws ec2 modify-vpc-peering-connection-options --vpc-peering-connection-id pcx-aaaabbbb --requester-peering-connection-options AllowDnsResolutionFromRemoteVpc=true"
        ]
      },
      "modify-vpc-tenancy": {
        "options": [
          "--vpc-id",
          "--instance-tenancy",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpc-tenancy --vpc-id vpc-1a2b3c4d --instance-tenancy default"
        ]
      },
      "modify-vpn-connection": {
        "options": [
          "--vpn-connection-id",
          "--transit-gateway-id",
          "--customer-gateway-id",
          "--vpn-gateway-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpn-connection --vpn-connection-id vpn-12345678901234567 --vpn-gateway-id vgw-11223344556677889"
        ]
      },
      "modify-vpn-connection-options": {
        "options": [
          "--vpn-connection-id",
          "--local-ipv4-network-cidr",
          "--remote-ipv4-network-cidr",
          "--local-ipv6-network-cidr",
          "--remote-ipv6-network-cidr",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpn-connection-options --vpn-connection-id vpn-1122334455aabbccd --local-ipv4-network-cidr 10.0.0.0/16"
        ]
      },
      "modify-vpn-tunnel-certificate": {
        "options": [
          "--vpn-connection-id",
          "--vpn-tunnel-outside-ip-address",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpn-tunnel-certificate --vpn-tunnel-outside-ip-address 203.0.113.17 --vpn-connection-id vpn-12345678901234567"
        ]
      },
      "modify-vpn-tunnel-options": {
        "options": [
          "--vpn-connection-id",
          "--vpn-tunnel-outside-ip-address",
          "--tunnel-options",
          "--dry-run",
          "--skip-tunnel-replacement",
          "--pre-shared-key-storage",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 modify-vpn-tunnel-options --vpn-connection-id vpn-12345678901234567 --vpn-tunnel-outside-ip-address 203.0.113.17 --tunnel-options Phase1DHGroupNumbers=[{Value=14},{Value=15},{Value=16},{Value=17},{Value=18}],Phase2DHGroupNumbers=[{Value=14},{Value=15},{Value=16},{Value=17},{Value=18}]"
        ]
      },
      "monitor-instances": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 monitor-instances --instance-ids i-1234567890abcdef0"
        ]
      },
      "move-address-to-vpc": {
        "options": [
          "--dry-run",
          "--public-ip",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 move-address-to-vpc --public-ip 54.123.4.56"
        ]
      },
      "move-byoip-cidr-to-ipam": {
        "options": [
          "--dry-run",
          "--cidr",
          "--ipam-pool-id",
          "--ipam-pool-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 move-byoip-cidr-to-ipam --region us-west-2 --ipam-pool-id ipam-pool-0a03d430ca3f5c035 --ipam-pool-owner 111111111111 --cidr 130.137.249.0/24",
          "aws ec2 move-byoip-cidr-to-ipam ^ --region us-west-2 ^ --ipam-pool-id ipam-pool-0a03d430ca3f5c035 ^ --ipam-pool-owner 111111111111 ^ --cidr 130.137.249.0/24"
        ]
      },
      "move-capacity-reservation-instances": {
        "options": [
          "--dry-run",
          "--client-token",
          "--source-capacity-reservation-id",
          "--destination-capacity-reservation-id",
          "--instance-count",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "provision-byoip-cidr": {
        "options": [
          "--cidr",
          "--cidr-authorization-context",
          "--publicly-advertisable",
          "--description",
          "--dry-run",
          "--pool-tag-specifications",
          "--multi-region",
          "--network-border-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 provision-byoip-cidr --cidr 203.0.113.25/24 --cidr-authorization-context Message=\"$text_message\",Signature=\"$signed_message\""
        ]
      },
      "provision-ipam-byoasn": {
        "options": [
          "--dry-run",
          "--ipam-id",
          "--asn",
          "--asn-authorization-context",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "provision-ipam-pool-cidr": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--cidr",
          "--cidr-authorization-context",
          "--netmask-length",
          "--client-token",
          "--verification-method",
          "--ipam-external-resource-verification-token-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 provision-ipam-pool-cidr --ipam-pool-id ipam-pool-0533048da7d823723 --cidr 10.0.0.0/24",
          "aws ec2 provision-ipam-pool-cidr ^ --ipam-pool-id ipam-pool-0533048da7d823723 ^ --cidr 10.0.0.0/24"
        ]
      },
      "provision-public-ipv4-pool-cidr": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--pool-id",
          "--netmask-length",
          "--network-border-group",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "purchase-capacity-block": {
        "options": [
          "--dry-run",
          "--tag-specifications",
          "--capacity-block-offering-id",
          "--instance-platform",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "purchase-capacity-block-extension": {
        "options": [
          "--capacity-block-extension-offering-id",
          "--capacity-reservation-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "purchase-host-reservation": {
        "options": [
          "--client-token",
          "--currency-code",
          "--host-id-set",
          "--limit-price",
          "--offering-id",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 purchase-host-reservation --offering-id hro-03f707bf363b6b324 --host-id-set h-013abcd2a00cbd123"
        ]
      },
      "purchase-reserved-instances-offering": {
        "options": [
          "--instance-count",
          "--reserved-instances-offering-id",
          "--purchase-time",
          "--dry-run",
          "--limit-price",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 purchase-reserved-instances-offering --reserved-instances-offering-id ec06327e-dd07-46ee-9398-75b5fexample --instance-count 3"
        ]
      },
      "purchase-scheduled-instances": {
        "options": [
          "--client-token",
          "--dry-run",
          "--purchase-requests",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 purchase-scheduled-instances --purchase-requests file://purchase-request.json"
        ]
      },
      "reboot-instances": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reboot-instances --instance-ids i-1234567890abcdef5"
        ]
      },
      "register-image": {
        "options": [
          "--image-location",
          "--billing-products",
          "--boot-mode",
          "--tpm-support",
          "--uefi-data",
          "--imds-support",
          "--tag-specifications",
          "--dry-run",
          "--name",
          "--description",
          "--architecture",
          "--kernel-id",
          "--ramdisk-id",
          "--root-device-name",
          "--block-device-mappings",
          "--virtualization-type",
          "--sriov-net-support",
          "--ena-support",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 register-image --name my-image --image-location amzn-s3-demo-bucket/myimage/image.manifest.xml",
          "aws ec2 register-image --name my-image --root-device-name /dev/xvda --block-device-mappings DeviceName=/dev/xvda,Ebs={SnapshotId=snap-0db2cf683925d191f} DeviceName=/dev/xvdf,Ebs={VolumeSize=100}"
        ]
      },
      "register-instance-event-notification-attributes": {
        "options": [
          "--dry-run",
          "--instance-tag-attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 register-instance-event-notification-attributes --instance-tag-attribute IncludeAllTagsOfInstance=true",
          "aws ec2 register-instance-event-notification-attributes --instance-tag-attribute InstanceTagKeys=\"tag-key1\",\"tag-key2\""
        ]
      },
      "register-transit-gateway-multicast-group-members": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--group-ip-address",
          "--network-interface-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 register-transit-gateway-multicast-group-members --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef79d6e597 --group-ip-address 224.0.1.0 --network-interface-ids eni-0e246d32695012e81"
        ]
      },
      "register-transit-gateway-multicast-group-sources": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--group-ip-address",
          "--network-interface-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 register-transit-gateway-multicast-group-sources --transit-gateway-multicast-domain-id tgw-mcast-domain-0c4905cef79d6e597 --group-ip-address 224.0.1.0 --network-interface-ids eni-07f290fc3c090cbae"
        ]
      },
      "reject-capacity-reservation-billing-ownership": {
        "options": [
          "--dry-run",
          "--capacity-reservation-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "reject-transit-gateway-multicast-domain-associations": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--transit-gateway-attachment-id",
          "--subnet-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "reject-transit-gateway-peering-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reject-transit-gateway-peering-attachment --transit-gateway-attachment-id tgw-attach-4455667788aabbccd --region us-east-2"
        ]
      },
      "reject-transit-gateway-vpc-attachment": {
        "options": [
          "--transit-gateway-attachment-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reject-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0a34fe6b4fEXAMPLE"
        ]
      },
      "reject-vpc-endpoint-connections": {
        "options": [
          "--dry-run",
          "--service-id",
          "--vpc-endpoint-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reject-vpc-endpoint-connections --service-id vpce-svc-03d5ebb7d9579a2b3 --vpc-endpoint-ids vpce-0c1308d7312217abc"
        ]
      },
      "reject-vpc-peering-connection": {
        "options": [
          "--dry-run",
          "--vpc-peering-connection-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reject-vpc-peering-connection --vpc-peering-connection-id pcx-1a2b3c4d"
        ]
      },
      "release-address": {
        "options": [
          "--allocation-id",
          "--public-ip",
          "--network-border-group",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 release-address --public-ip 198.51.100.0",
          "aws ec2 release-address --allocation-id eipalloc-64d5890a"
        ]
      },
      "release-hosts": {
        "options": [
          "--host-ids",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 release-hosts --host-id=h-0029d6e3cacf1b3da"
        ]
      },
      "release-ipam-pool-allocation": {
        "options": [
          "--dry-run",
          "--ipam-pool-id",
          "--cidr",
          "--ipam-pool-allocation-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 release-ipam-pool-allocation --ipam-pool-id ipam-pool-07bdd12d7c94e4693 --cidr 10.0.0.0/23 --ipam-pool-allocation-id ipam-pool-alloc-0e66a1f730da54791b99465b79e7d1e89 --region us-west-1"
        ]
      },
      "replace-iam-instance-profile-association": {
        "options": [
          "--iam-instance-profile",
          "--association-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-iam-instance-profile-association --iam-instance-profile Name=AdminRole --association-id iip-assoc-060bae234aac2e7fa"
        ]
      },
      "replace-image-criteria-in-allowed-images-settings": {
        "options": [
          "--image-criteria",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "replace-network-acl-association": {
        "options": [
          "--dry-run",
          "--association-id",
          "--network-acl-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-network-acl-association --association-id aclassoc-e5b95c8c --network-acl-id acl-5fb85d36"
        ]
      },
      "replace-network-acl-entry": {
        "options": [
          "--dry-run",
          "--network-acl-id",
          "--rule-number",
          "--protocol",
          "--rule-action",
          "--egress",
          "--cidr-block",
          "--ipv6-cidr-block",
          "--icmp-type-code",
          "--port-range",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-network-acl-entry --network-acl-id acl-5fb85d36 --ingress --rule-number 100 --protocol udp --port-range From=53,To=53 --cidr-block 203.0.113.12/24 --rule-action allow"
        ]
      },
      "replace-route": {
        "options": [
          "--destination-prefix-list-id",
          "--vpc-endpoint-id",
          "--local-target",
          "--transit-gateway-id",
          "--local-gateway-id",
          "--carrier-gateway-id",
          "--core-network-arn",
          "--dry-run",
          "--route-table-id",
          "--destination-cidr-block",
          "--gateway-id",
          "--destination-ipv6-cidr-block",
          "--egress-only-internet-gateway-id",
          "--instance-id",
          "--network-interface-id",
          "--vpc-peering-connection-id",
          "--nat-gateway-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-route --route-table-id rtb-22574640 --destination-cidr-block 10.0.0.0/16 --gateway-id vgw-9a4cacf3"
        ]
      },
      "replace-route-table-association": {
        "options": [
          "--dry-run",
          "--association-id",
          "--route-table-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-route-table-association --association-id rtbassoc-781d0d1a --route-table-id rtb-22574640"
        ]
      },
      "replace-transit-gateway-route": {
        "options": [
          "--destination-cidr-block",
          "--transit-gateway-route-table-id",
          "--transit-gateway-attachment-id",
          "--blackhole",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 replace-transit-gateway-route --destination-cidr-block 10.0.2.0/24 --transit-gateway-attachment-id tgw-attach-09b52ccdb5EXAMPLE --transit-gateway-route-table-id tgw-rtb-0a823edbdeEXAMPLE"
        ]
      },
      "replace-vpn-tunnel": {
        "options": [
          "--vpn-connection-id",
          "--vpn-tunnel-outside-ip-address",
          "--apply-pending-maintenance",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "report-instance-status": {
        "options": [
          "--dry-run",
          "--instances",
          "--status",
          "--start-time",
          "--end-time",
          "--reason-codes",
          "--description",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 report-instance-status --instances i-1234567890abcdef0 --status impaired --reason-codes unresponsive"
        ]
      },
      "request-spot-fleet": {
        "options": [
          "--dry-run",
          "--spot-fleet-request-config",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 request-spot-fleet --spot-fleet-request-config file://config.json",
          "aws ec2 request-spot-fleet --spot-fleet-request-config file://config.json",
          "aws ec2 request-spot-fleet --spot-fleet-request-config file://config.json",
          "aws ec2 request-spot-fleet --spot-fleet-request-config file://config.json"
        ]
      },
      "request-spot-instances": {
        "options": [
          "--launch-specification",
          "--tag-specifications",
          "--instance-interruption-behavior",
          "--dry-run",
          "--spot-price",
          "--client-token",
          "--instance-count",
          "--type",
          "--valid-from",
          "--valid-until",
          "--launch-group",
          "--availability-zone-group",
          "--block-duration-minutes",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 request-spot-instances --spot-price \"0.03\" --instance-count 5 --type \"one-time\" --launch-specification file://specification.json",
          "aws ec2 request-spot-instances --spot-price \"0.050\" --instance-count 5 --type \"one-time\" --launch-specification file://specification.json",
          "aws ec2 request-spot-instances --spot-price \"0.050\" --instance-count 1 --type \"one-time\" --launch-specification file://specification.json"
        ]
      },
      "reset-address-attribute": {
        "options": [
          "--allocation-id",
          "--attribute",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-address-attribute --allocation-id eipalloc-abcdef01234567890 --attribute domain-name",
          "aws ec2 reset-address-attribute ^ --allocation-id eipalloc-abcdef01234567890 ^ --attribute domain-name"
        ]
      },
      "reset-ebs-default-kms-key-id": {
        "options": [
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-ebs-default-kms-key-id"
        ]
      },
      "reset-fpga-image-attribute": {
        "options": [
          "--dry-run",
          "--fpga-image-id",
          "--attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-fpga-image-attribute --fpga-image-id afi-0d123e123bfc85abc --attribute loadPermission"
        ]
      },
      "reset-image-attribute": {
        "options": [
          "--attribute",
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-image-attribute --image-id ami-5731123e --attribute launchPermission"
        ]
      },
      "reset-instance-attribute": {
        "options": [
          "--dry-run",
          "--instance-id",
          "--attribute",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-instance-attribute --instance-id i-1234567890abcdef0 --attribute sourceDestCheck",
          "aws ec2 reset-instance-attribute --instance-id i-1234567890abcdef0 --attribute kernel",
          "aws ec2 reset-instance-attribute --instance-id i-1234567890abcdef0 --attribute ramdisk"
        ]
      },
      "reset-network-interface-attribute": {
        "options": [
          "--dry-run",
          "--network-interface-id",
          "--source-dest-check",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-network-interface-attribute --network-interface-id eni-686ea200 --source-dest-check"
        ]
      },
      "reset-snapshot-attribute": {
        "options": [
          "--attribute",
          "--snapshot-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 reset-snapshot-attribute --snapshot-id snap-1234567890abcdef0 --attribute createVolumePermission"
        ]
      },
      "restore-address-to-classic": {
        "options": [
          "--dry-run",
          "--public-ip",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 restore-address-to-classic --public-ip 198.51.100.0"
        ]
      },
      "restore-image-from-recycle-bin": {
        "options": [
          "--image-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 restore-image-from-recycle-bin --image-id ami-0111222333444abcd"
        ]
      },
      "restore-managed-prefix-list-version": {
        "options": [
          "--dry-run",
          "--prefix-list-id",
          "--previous-version",
          "--current-version",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 restore-managed-prefix-list-version --prefix-list-id pl-0123456abcabcabc1 --current-version 2 --previous-version 1"
        ]
      },
      "restore-snapshot-from-recycle-bin": {
        "options": [
          "--snapshot-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 restore-snapshot-from-recycle-bin --snapshot-id snap-01234567890abcdef"
        ]
      },
      "restore-snapshot-tier": {
        "options": [
          "--snapshot-id",
          "--temporary-restore-days",
          "--permanent-restore",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 restore-snapshot-tier --snapshot-id snap-01234567890abcedf --permanent-restore",
          "aws ec2 restore-snapshot-tier --snapshot-id snap-01234567890abcedf --temporary-restore-days 5",
          "aws ec2 restore-snapshot-tier --snapshot-id snap-01234567890abcedf --temporary-restore-days 10",
          "aws ec2 restore-snapshot-tier --snapshot-id snap-01234567890abcedf --permanent-restore"
        ]
      },
      "revoke-client-vpn-ingress": {
        "options": [
          "--client-vpn-endpoint-id",
          "--target-network-cidr",
          "--access-group-id",
          "--revoke-all-groups",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 revoke-client-vpn-ingress --client-vpn-endpoint-id cvpn-endpoint-123456789123abcde --target-network-cidr 0.0.0.0/0 --revoke-all-groups"
        ]
      },
      "revoke-security-group-egress": {
        "options": [
          "--security-group-rule-ids",
          "--dry-run",
          "--group-id",
          "--ip-permissions",
          "--protocol",
          "--port",
          "--cidr",
          "--source-group",
          "--group-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 revoke-security-group-egress --group-id sg-026c12253ce15eff7 --ip-permissions [{IpProtocol=tcp,FromPort=80,ToPort=80,IpRanges=[{CidrIp=10.0.0.0/16}]",
          "aws ec2 revoke-security-group-egress --group-id sg-026c12253ce15eff7 --ip-permissions '[{\"IpProtocol\": \"tcp\", \"FromPort\": 443, \"ToPort\": 443,\"UserIdGroupPairs\": [{\"GroupId\": \"sg-06df23a01ff2df86d\"}]}]'"
        ]
      },
      "revoke-security-group-ingress": {
        "options": [
          "--group-id",
          "--group-name",
          "--ip-permissions",
          "--security-group-rule-ids",
          "--dry-run",
          "--protocol",
          "--port",
          "--cidr",
          "--source-group",
          "--group-owner",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 revoke-security-group-ingress --group-name mySecurityGroup --protocol tcp --port 22 --cidr 203.0.113.0/24",
          "aws ec2 revoke-security-group-ingress --group-id sg-026c12253ce15eff7 --ip-permissions IpProtocol=icmp,FromPort=3,ToPort=4,IpRanges=[{CidrIp=0.0.0.0/0}]"
        ]
      },
      "run-instances": {
        "options": [
          "--block-device-mappings",
          "--image-id",
          "--instance-type",
          "--ipv6-address-count",
          "--ipv6-addresses",
          "--kernel-id",
          "--key-name",
          "--monitoring",
          "--placement",
          "--ramdisk-id",
          "--security-group-ids",
          "--security-groups",
          "--subnet-id",
          "--user-data",
          "--elastic-gpu-specification",
          "--elastic-inference-accelerators",
          "--tag-specifications",
          "--launch-template",
          "--instance-market-options",
          "--credit-specification",
          "--cpu-options",
          "--capacity-reservation-specification",
          "--hibernation-options",
          "--license-specifications",
          "--metadata-options",
          "--enclave-options",
          "--private-dns-name-options",
          "--maintenance-options",
          "--disable-api-stop",
          "--enable-primary-ipv6",
          "--network-performance-options",
          "--operator",
          "--dry-run",
          "--disable-api-termination",
          "--instance-initiated-shutdown-behavior",
          "--private-ip-address",
          "--client-token",
          "--additional-info",
          "--network-interfaces",
          "--iam-instance-profile",
          "--ebs-optimized",
          "--count",
          "--secondary-private-ip-addresses",
          "--secondary-private-ip-address-count",
          "--associate-public-ip-address",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --key-name MyKeyPair",
          "aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --subnet-id subnet-08fc749671b2d077c --security-group-ids sg-0b0384b66d7d692f9 --associate-public-ip-address --key-name MyKeyPair",
          "aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --subnet-id subnet-08fc749671b2d077c --security-group-ids sg-0b0384b66d7d692f9 --key-name MyKeyPair --block-device-mappings file://mapping.json",
          "aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --count 1 --subnet-id subnet-08fc749671b2d077c --key-name MyKeyPair --security-group-ids sg-0b0384b66d7d692f9 --tag-specifications 'ResourceType=instance,Tags=[{Key=webserver,Value=production}]' 'ResourceType=volume,Tags=[{Key=cost-center,Value=cc123}]'",
          "aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --count 1 --subnet-id subnet-08fc749671b2d077c --key-name MyKeyPair --security-group-ids sg-0b0384b66d7d692f9 --user-data file://my_script.txt"
        ]
      },
      "run-scheduled-instances": {
        "options": [
          "--client-token",
          "--dry-run",
          "--instance-count",
          "--launch-specification",
          "--scheduled-instance-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 run-scheduled-instances --scheduled-instance-id sci-1234-1234-1234-1234-123456789012 --instance-count 1 --launch-specification file://launch-specification.json",
          "aws ec2 run-scheduled-instances --scheduled-instance-id sci-1234-1234-1234-1234-123456789012 --instance-count 1 --launch-specification file://launch-specification.json"
        ]
      },
      "search-local-gateway-routes": {
        "options": [
          "--local-gateway-route-table-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 search-local-gateway-routes --local-gateway-route-table-id lgw-rtb-059615ef7dEXAMPLE --filters \"Name=type,Values=static\""
        ]
      },
      "search-transit-gateway-multicast-groups": {
        "options": [
          "--transit-gateway-multicast-domain-id",
          "--filters",
          "--dry-run",
          "--cli-input-json",
          "--starting-token",
          "--page-size",
          "--max-items",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 search-transit-gateway-multicast-groups --transit-gateway-multicast-domain-id tgw-mcast-domain-000fb24d04EXAMPLE"
        ]
      },
      "search-transit-gateway-routes": {
        "options": [
          "--transit-gateway-route-table-id",
          "--filters",
          "--max-results",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0a823edbdeEXAMPLE --filters \"Name=type,Values=static\""
        ]
      },
      "send-diagnostic-interrupt": {
        "options": [
          "--instance-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 send-diagnostic-interrupt --instance-id i-1234567890abcdef0"
        ]
      },
      "start-declarative-policies-report": {
        "options": [
          "--dry-run",
          "--s3-bucket",
          "--s3-prefix",
          "--target-id",
          "--tag-specifications",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": []
      },
      "start-instances": {
        "options": [
          "--instance-ids",
          "--additional-info",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 start-instances --instance-ids i-1234567890abcdef0"
        ]
      },
      "start-network-insights-access-scope-analysis": {
        "options": [
          "--network-insights-access-scope-id",
          "--dry-run",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 start-network-insights-access-scope-analysis --region us-east-1 --network-insights-access-scope-id nis-123456789111"
        ]
      },
      "start-network-insights-analysis": {
        "options": [
          "--network-insights-path-id",
          "--additional-accounts",
          "--filter-in-arns",
          "--filter-out-arns",
          "--dry-run",
          "--tag-specifications",
          "--client-token",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 start-network-insights-analysis --network-insights-path-id nip-0b26f224f1d131fa8"
        ]
      },
      "start-vpc-endpoint-service-private-dns-verification": {
        "options": [
          "--dry-run",
          "--service-id",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 start-vpc-endpoint-service-private-dns-verification --service-id vpce-svc-071afff70666e61e0"
        ]
      },
      "stop-instances": {
        "options": [
          "--instance-ids",
          "--hibernate",
          "--dry-run",
          "--force",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 stop-instances --instance-ids i-1234567890abcdef0",
          "aws ec2 stop-instances --instance-ids i-1234567890abcdef0 --hibernate"
        ]
      },
      "terminate-client-vpn-connections": {
        "options": [
          "--client-vpn-endpoint-id",
          "--connection-id",
          "--username",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 terminate-client-vpn-connections --client-vpn-endpoint-id vpn-endpoint-123456789123abcde --connection-id cvpn-connection-04edd76f5201e0cb8"
        ]
      },
      "terminate-instances": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 terminate-instances --instance-ids i-1234567890abcdef0"
        ]
      },
      "unassign-ipv6-addresses": {
        "options": [
          "--ipv6-prefixes",
          "--network-interface-id",
          "--ipv6-addresses",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 unassign-ipv6-addresses --ipv6-addresses 2001:db8:1234:1a00:3304:8879:34cf:4071 --network-interface-id eni-23c49b68"
        ]
      },
      "unassign-private-ip-addresses": {
        "options": [
          "--ipv4-prefixes",
          "--network-interface-id",
          "--private-ip-addresses",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 unassign-private-ip-addresses --network-interface-id eni-e5aa89a3 --private-ip-addresses 10.0.0.82"
        ]
      },
      "unassign-private-nat-gateway-address": {
        "options": [
          "--nat-gateway-id",
          "--private-ip-addresses",
          "--max-drain-duration-seconds",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 unassign-private-nat-gateway-address --nat-gateway-id nat-1234567890abcdef0 --private-ip-addresses 10.0.20.197"
        ]
      },
      "unlock-snapshot": {
        "options": [
          "--snapshot-id",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 unlock-snapshot --snapshot-id snap-0b5e733b4a8df6e0d"
        ]
      },
      "unmonitor-instances": {
        "options": [
          "--instance-ids",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 unmonitor-instances --instance-ids i-1234567890abcdef0"
        ]
      },
      "update-security-group-rule-descriptions-egress": {
        "options": [
          "--dry-run",
          "--group-id",
          "--group-name",
          "--ip-permissions",
          "--security-group-rule-descriptions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 update-security-group-rule-descriptions-egress --group-id sg-02f0d35a850ba727f --ip-permissions IpProtocol=tcp,FromPort=80,ToPort=80,IpRanges=[{CidrIp=203.0.113.0/24,Description=\"Outbound HTTP access to server 2\"}]"
        ]
      },
      "update-security-group-rule-descriptions-ingress": {
        "options": [
          "--dry-run",
          "--group-id",
          "--group-name",
          "--ip-permissions",
          "--security-group-rule-descriptions",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 update-security-group-rule-descriptions-ingress --group-id sg-02f0d35a850ba727f --ip-permissions IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges='[{CidrIp=203.0.113.0/16,Description=\"SSH access from corpnet\"}]'",
          "aws ec2 update-security-group-rule-descriptions-ingress --group-id sg-02f0d35a850ba727f --ip-permissions IpProtocol=tcp,FromPort=22,ToPort=22,PrefixListIds='[{PrefixListId=pl-12345678,Description=\"SSH access from corpnet\"}]'"
        ]
      },
      "wait": {
        "options": [],
        "examples": []
      },
      "withdraw-byoip-cidr": {
        "options": [
          "--cidr",
          "--dry-run",
          "--cli-input-json",
          "--generate-cli-skeleton"
        ],
        "examples": [
          "aws ec2 withdraw-byoip-cidr --cidr 203.0.113.25/24"
        ]
      }
    }
  }
};
