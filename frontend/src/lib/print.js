// Receipt printing helper - matches thermal printer format
export function printReceipt(ticket, settings) {
  const w = window.open('', 'PRINT', 'height=600,width=400')
  
  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    const d = new Date(dateStr)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = String(d.getFullYear()).slice(-2)
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`
  }
  
  const getShift = (entryTime) => {
    const hour = new Date(entryTime).getHours()
    if (hour >= 6 && hour < 14) return '1'
    if (hour >= 14 && hour < 22) return '2'
    return '3'
  }
  
  const vehicleTypeMap = {
    '2w': 'SCOOTER',
    '4w': 'CAR'
  }
  
  // Format ticket number as 001-00001 (location-ticket_id)
  const formatTicketNo = (ticket) => {
    const locationCode = '001'
    const ticketId = String(ticket.id || 1).padStart(5, '0')
    return `${locationCode}-${ticketId}`
  }
  
  // Get header text and split if needed
  const headerText = settings?.header_text || 'RAJKOT RAILWAY JUNCTION PARKING'
  const headerLines = headerText.split(' PARKING')
  const headerLine1 = headerLines[0] || 'RAJKOT RAILWAY JUNCTION'
  const headerLine2 = headerLines.length > 1 ? 'PARKING' : (headerText.includes('PARKING') ? 'PARKING' : '')
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Parking Receipt</title>
      <style>
        @media print {
          @page { margin: 0; size: 58mm auto; }
          body { margin: 0; padding: 5mm; }
        }
        body {
          font-family: 'Courier New', monospace;
          font-size: 12px;
          width: 58mm;
          margin: 0 auto;
          padding: 5mm;
          line-height: 1.4;
        }
        .center { text-align: center; }
        .bold { font-weight: bold; }
        .divider { border-top: 1px dashed #000; margin: 5px 0; padding-top: 2px; }
        .large { font-size: 14px; }
        .charges { font-size: 13px; }
      </style>
    </head>
    <body>
      <div class="center bold large" style="margin-bottom: 3px;">
        ${headerLine1}
      </div>
      ${headerLine2 ? `<div class="center bold large" style="margin-bottom: 5px;">${headerLine2}</div>` : ''}
      <div class="divider"></div>
      
      <div style="margin: 4px 0; font-size: 11px;">
        <div>TICK NO: ${formatTicketNo(ticket)}</div>
        <div>SHIFT: ${getShift(ticket.entry_time)}</div>
        <div>OP. CODE: ${String(ticket.operator_id || '01').padStart(2, '0')}</div>
        <div>OP. NAME: ${ticket.operator?.name?.substring(0, 3).toUpperCase() || 'AAA'}</div>
        <div>VEHICLE: ${vehicleTypeMap[ticket.vehicle_type] || ticket.vehicle_type.toUpperCase()}</div>
        <div>D&T: ${formatDate(ticket.entry_time)} M:00000000</div>
        ${ticket.exit_time ? `<div>EXIT: ${formatDate(ticket.exit_time)}</div>` : ''}
        <div class="bold charges" style="margin-top: 4px;">PARKING CHARGES : ₹.${Number(ticket.charge || 0).toFixed(2)}</div>
        ${ticket.vehicle_no ? `<div>VEH. NO: ${ticket.vehicle_no}</div>` : ''}
      </div>
      
      <div class="divider"></div>
      <div style="font-size: 10px; margin: 3px 0;">
        <div>RS.15-2HRS, RS20-2/6HRS</div>
        <div>RS.30-6/12HRS, RS.40 24HRS</div>
      </div>
      
      <div class="divider"></div>
      <div style="font-size: 10px; margin-top: 3px;">
        <div>GSTIN : ${settings?.gstin || '24ABOFM7256K12P'}</div>
        <div class="bold center" style="margin: 3px 0;">${settings?.company_name || 'MADHAV ENTERPRISE'}</div>
        <div class="center" style="margin-top: 3px;">${settings?.footer_text || 'HAVE A NICE JOURNEY'}</div>
      </div>
    </body>
    </html>`
  
  w.document.write(html)
  w.document.close()
  w.focus()
  setTimeout(() => {
    w.print()
    setTimeout(() => w.close(), 100)
  }, 250)
}

