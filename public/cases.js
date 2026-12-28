// Fictional TRACE case files from the House of Gyi library.
const caseFiles = [
  {
    "slug": "vendor-risk-snapshot",
    "service": "due-diligence",
    "title": "Vendor Risk Snapshot",
    "form": "Procurement review",
    "question": "Does the bidder operate a local warehouse?",
    "decision": "The company number matches, but the only documented local address belongs to its registered agent. The buyer still needs proof of a working warehouse.",
    "evidence": [
      {
        "date": "March 2",
        "source": "Purchasing policy, section 4",
        "excerpt": "A local supplier must operate a staffed warehouse inside the service area on the date of the bid."
      },
      {
        "date": "March 8",
        "source": "Company register extract",
        "excerpt": "Entity DEMO-041 is active. The register lists a local address for receiving official notices through an agent."
      },
      {
        "date": "March 11",
        "source": "Supplier bid, cover sheet",
        "excerpt": "The bidder lists DEMO-041, repeats the agent’s address, and claims a local warehouse. The bid gives no warehouse address."
      }
    ],
    "findings": [
      {
        "status": "Verified",
        "text": "The bidder and the registered company share the same entity number and mailing address.",
        "cites": [
          2,
          3
        ]
      },
      {
        "status": "Unresolved",
        "text": "The address on file establishes where notices go. Neither record shows a staffed warehouse there or elsewhere in the area.",
        "cites": [
          1,
          2,
          3
        ]
      }
    ],
    "action": "Ask for a dated site permit or lease and a staffing record with personal details removed. Apply the same test to every bidder before awarding a local preference."
  },
  {
    "slug": "published-price",
    "service": "digital-forensics",
    "title": "A price change after approval",
    "form": "Version comparison",
    "question": "Did the website publish the price the restaurant approved?",
    "decision": "The menu displayed a different price from the approved file for at least one captured visit. The available records cannot establish who initiated the change.",
    "evidence": [
      {
        "date": "May 6, 09:00 UTC",
        "source": "Approved menu, revision 8",
        "excerpt": "The signed menu lists the lunch set at 12,000 kyat."
      },
      {
        "date": "May 6, 09:18 UTC",
        "source": "Publishing history",
        "excerpt": "A shared editor account saved revision 9. The history has no individual author field."
      },
      {
        "date": "May 6, 09:25 UTC",
        "source": "Archived public menu",
        "excerpt": "The page capture shows the same lunch set at 21,000 kyat."
      }
    ],
    "findings": [
      {
        "status": "Conflicting",
        "text": "The public price differs from the signed amount by 9,000 kyat. A transposition is one possible explanation.",
        "cites": [
          1,
          3
        ]
      },
      {
        "status": "Unresolved",
        "text": "The save occurred between approval and capture. The log does not identify the individual or show which field changed.",
        "cites": [
          1,
          2,
          3
        ]
      }
    ],
    "action": "Have the menu owner verify the approved price and compare the full revision history. Record when the corrected public page becomes visible."
  },
  {
    "slug": "supplier-outage",
    "service": "incident-response",
    "title": "A supplier outage exercise",
    "form": "Tabletop exercise",
    "question": "Who can authorize a switch to manual dispatch?",
    "decision": "The team recognized the interruption and notified the right group. Only one person could authorize the fallback, and the plan named no alternate.",
    "evidence": [
      {
        "date": "June 1",
        "source": "Dispatch continuity plan",
        "excerpt": "The operations lead authorizes manual dispatch after fifteen minutes of service interruption."
      },
      {
        "date": "June 12, 14:00 UTC",
        "source": "Exercise scenario",
        "excerpt": "The routing supplier reports that its system is unavailable. The operations lead is away."
      },
      {
        "date": "June 12, 14:22 UTC",
        "source": "Observer’s log",
        "excerpt": "Dispatch staff notified operations at 14:04. The team is still waiting for authorization."
      }
    ],
    "findings": [
      {
        "status": "Verified",
        "text": "Seven minutes after the plan’s threshold, staff were still waiting for a decision.",
        "cites": [
          1,
          2,
          3
        ]
      },
      {
        "status": "Unresolved",
        "text": "The written plan does not identify who can act when the designated lead is absent.",
        "cites": [
          1,
          2
        ]
      }
    ],
    "action": "Assign an alternate with documented authority, update the contact list, and repeat the exercise with the lead unavailable."
  },
  {
    "slug": "contract-amendment",
    "service": "due-diligence",
    "title": "A change to a public contract",
    "form": "Contract review",
    "question": "Did a council vote increase the amount owed to a vendor?",
    "decision": "The council approved a spending ceiling. The signed amendment committed a smaller amount. Neither document establishes what the city has paid.",
    "evidence": [
      {
        "date": "April 1",
        "source": "Original award",
        "excerpt": "The city signs a maintenance agreement for $80,000."
      },
      {
        "date": "April 16",
        "source": "Council minutes, item 7",
        "excerpt": "Members authorize an increase of up to $20,000 for additional work."
      },
      {
        "date": "April 22",
        "source": "Signed amendment",
        "excerpt": "The parties agree to add $12,500 of work. All other terms remain unchanged."
      }
    ],
    "findings": [
      {
        "status": "Verified",
        "text": "The amended contract totals $92,500. The remaining $7,500 of authorized capacity is outside this amendment.",
        "cites": [
          1,
          2,
          3
        ]
      },
      {
        "status": "Unresolved",
        "text": "No invoice, payment register, or receipt appears in the reviewed file.",
        "cites": [
          1,
          2,
          3
        ]
      }
    ],
    "action": "Request the invoice register and disbursement record. Report authorized, contracted, and paid amounts separately."
  },
  {
    "slug": "freight-timeline",
    "service": "digital-forensics",
    "title": "Two timestamps on a freight shipment",
    "form": "Timeline review",
    "question": "Did a departure scan occur before the warehouse released the load?",
    "decision": "The systems used different time zones. With the times converted to UTC, the departure scan came twelve minutes after release.",
    "evidence": [
      {
        "date": "July 14",
        "source": "Warehouse release export",
        "excerpt": "Load DEMO-62 was released at 08:40 with a recorded offset of UTC−05:00."
      },
      {
        "date": "July 14",
        "source": "Carrier event file",
        "excerpt": "The departure scan for DEMO-62 reads 13:52 UTC."
      },
      {
        "date": "July 14",
        "source": "Dispatch summary",
        "excerpt": "A manually prepared note places departure before release. It omits both time zones."
      }
    ],
    "findings": [
      {
        "status": "Verified",
        "text": "Release at 08:40 UTC−05:00 converts to 13:40 UTC, twelve minutes before the scan.",
        "cites": [
          1,
          2
        ]
      },
      {
        "status": "Conflicting",
        "text": "The summary reverses the order recorded in the two systems. The original records establish scan order, not the truck’s physical position.",
        "cites": [
          1,
          2,
          3
        ]
      }
    ],
    "action": "Correct the summary and preserve both original timestamps. If physical departure matters, request the authorized gate record."
  },
  {
    "slug": "handoff-review",
    "service": "incident-response",
    "title": "The missing shift handoff",
    "form": "After-action review",
    "question": "Did the next shift know who owned the unresolved alert?",
    "decision": "The alert appeared in the shift log, but the response team did not record a handoff to a named role.",
    "evidence": [
      {
        "date": "August 4",
        "source": "Escalation procedure",
        "excerpt": "The outgoing coordinator must record the receiving role and obtain acknowledgment for each unresolved alert."
      },
      {
        "date": "August 8, 19:48 UTC",
        "source": "Exercise log",
        "excerpt": "The outgoing coordinator adds an unresolved account alert to the shared queue."
      },
      {
        "date": "August 8, 20:15 UTC",
        "source": "Shift checklist",
        "excerpt": "The alert appears on the list. The receiving role and acknowledgment fields are empty."
      }
    ],
    "findings": [
      {
        "status": "Verified",
        "text": "The team preserved the alert in both the queue and the shift checklist.",
        "cites": [
          2,
          3
        ]
      },
      {
        "status": "Unresolved",
        "text": "The record cannot establish whether anyone accepted responsibility in a separate conversation.",
        "cites": [
          1,
          3
        ]
      }
    ],
    "action": "Require a receiving role and acknowledgment time before closing the handoff. Test the updated checklist during the next shift exercise."
  }
];
