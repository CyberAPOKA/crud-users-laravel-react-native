/**
 * Format date from YYYY-MM-DD to DD/MM/YYYY
 */
export function formatDateToPtBR(dateString?: string): string {
  if (!dateString) return "";

  try {
    const parts = dateString.split("-");
    if (parts.length === 3) {
      const year = parts[0];
      const month = parts[1];
      const day = parts[2];
      return `${day}/${month}/${year}`;
    }
    return dateString;
  } catch {
    return dateString;
  }
}

/**
 * Format datetime from YYYY-MM-DD HH:mm:ss to DD/MM/YYYY HH:mm
 */
export function formatDateTimeToPtBR(dateTimeString?: string): string {
  if (!dateTimeString) return "";

  try {
    const datePart = dateTimeString.split(" ")[0];
    const timePart = dateTimeString.split(" ")[1];

    if (datePart) {
      const parts = datePart.split("-");
      if (parts.length === 3) {
        const year = parts[0];
        const month = parts[1];
        const day = parts[2];
        const formattedDate = `${day}/${month}/${year}`;

        if (timePart) {
          const timeParts = timePart.split(":");
          if (timeParts.length >= 2) {
            const hours = timeParts[0];
            const minutes = timeParts[1];
            return `${formattedDate} ${hours}:${minutes}`;
          }
        }

        return formattedDate;
      }
    }
    return dateTimeString;
  } catch {
    return dateTimeString;
  }
}

/**
 * Format date input with mask DD/MM/YYYY
 */
export function formatDateInput(text: string): string {
  const numbers = text.replace(/\D/g, "");

  if (numbers.length <= 2) {
    return numbers;
  } else if (numbers.length <= 4) {
    return `${numbers.slice(0, 2)}/${numbers.slice(2)}`;
  } else if (numbers.length <= 8) {
    return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(4)}`;
  } else {
    return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}/${numbers.slice(
      4,
      8
    )}`;
  }
}

/**
 * Convert DD/MM/YYYY to YYYY-MM-DD for backend
 */
export function convertToBackendFormat(dateString: string): string {
  if (!dateString) return "";

  const parts = dateString.split("/");
  if (parts.length === 3) {
    const day = parts[0].padStart(2, "0");
    const month = parts[1].padStart(2, "0");
    const year = parts[2];
    return `${year}-${month}-${day}`;
  }

  return dateString;
}

/**
 * Convert YYYY-MM-DD to DD/MM/YYYY
 */
export function convertFromBackendFormat(dateString: string): string {
  if (!dateString) return "";

  const parts = dateString.split("-");
  if (parts.length === 3) {
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    return `${day}/${month}/${year}`;
  }

  return dateString;
}
