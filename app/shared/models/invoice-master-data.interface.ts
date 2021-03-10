export interface InvoiceMasterData {
  id: number;
  supplierName: string;
  supplierTaxCode: string;
  customerName: string;
  customerTaxCode: string;
  invoiceNumber: string;
  invoiceType: string;
  invoiceIssueDate: Date;
  deliveryAddress: string;
  totalPriceBeforeDiscount: number;
  discountPercentage: number;
  discountAmount: number;
  totalPriceBeforeVat: number;
  vatRate: number;
  vatCode: number;
  vatAmount: number;
  totalAmount: number;
  totalAmountInBaseCurrency: number;
  numberOfDetailLines: number;
}

