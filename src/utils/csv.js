export const downloadCSV = (data, filename = 'data.csv') => {
    const csvRows = [];
    // Extract headers
    const headers = Object.keys(data[0]);
    csvRows.push(headers.join(','));
  
    // Map through data and convert each row to CSV
    for (const row of data) {
      csvRows.push(headers.map(header => JSON.stringify(row[header] || '')).join(','));
    }
  
    // Create a Blob from the CSV string
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
  
    // Create a link element and trigger the download
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };
  