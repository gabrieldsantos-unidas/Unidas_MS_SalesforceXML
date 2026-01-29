import type { LeadData } from '../types';

export function buildSOAPBody(lead: LeadData, sessionId: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<env:Envelope xmlns:env="http://schemas.xmlsoap.org/soap/envelope/"
              xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
              xmlns:urn="urn:partner.soap.sforce.com">
<env:Header>
<urn:SessionHeader>
<urn:sessionId>${sessionId}</urn:sessionId>
</urn:SessionHeader>
</env:Header>

  <env:Body>
<urn:convertLead>
<urn:leadConverts>
<urn:leadId>${lead.leadId}</urn:leadId>
<urn:ownerId>${lead.ownerId}</urn:ownerId>
<urn:accountId>${lead.accountId}</urn:accountId>
<urn:contactId>${lead.contactId}</urn:contactId>
<urn:doNotCreateOpportunity>false</urn:doNotCreateOpportunity>
<urn:convertedStatus>Convertido</urn:convertedStatus>
</urn:leadConverts>
</urn:convertLead>
</env:Body>
</env:Envelope>`;
}

export async function sendLeadConversion(
  url: string,
  bearerToken: string,
  lead: LeadData
): Promise<{ success: boolean; message: string; response?: string }> {
  try {
    const soapBody = buildSOAPBody(lead, bearerToken);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${bearerToken}`,
        'Content-Type': 'text/xml',
        'SOAPAction': '""',
      },
      body: soapBody,
    });

    const responseText = await response.text();

    if (response.ok) {
      return {
        success: true,
        message: 'Lead converted successfully',
        response: responseText,
      };
    } else {
      return {
        success: false,
        message: `Error: ${response.status} ${response.statusText}`,
        response: responseText,
      };
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
