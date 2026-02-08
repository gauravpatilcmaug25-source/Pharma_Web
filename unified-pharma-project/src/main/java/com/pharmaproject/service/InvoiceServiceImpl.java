package com.pharmaproject.service;

import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.pharmaproject.entity.Order;
import com.pharmaproject.entity.OrderItem;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class InvoiceServiceImpl implements InvoiceService {

    @Override
    public byte[] generateInvoice(Order order) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PdfWriter writer = new PdfWriter(baos);
            PdfDocument pdfDoc = new PdfDocument(writer);
            Document document = new Document(pdfDoc);

            document.add(new Paragraph("PHARMA STORE INVOICE")
                    .setTextAlignment(TextAlignment.CENTER)
                    .setBold()
                    .setFontSize(18));

            document.add(new Paragraph(" "));
            document.add(new Paragraph("Order ID: #" + order.getId()));
            document.add(new Paragraph("Order Date: " + 
                order.getOrderDate().format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss"))));
            
            if (order.getCustomer() != null) {
                document.add(new Paragraph("Customer: " + order.getCustomer().getName()));
            }
            
            document.add(new Paragraph("Status: " + order.getStatus()));
            document.add(new Paragraph(" "));

            float[] columnWidths = {250, 80, 80, 80};
            Table table = new Table(columnWidths);
            
            table.addHeaderCell(new Paragraph("Product").setBold());
            table.addHeaderCell(new Paragraph("Qty").setBold());
            table.addHeaderCell(new Paragraph("Price").setBold());
            table.addHeaderCell(new Paragraph("Subtotal").setBold());

            if (order.getOrderItems() != null) {
                for (OrderItem item : order.getOrderItems()) {
                    table.addCell(item.getProduct().getName());
                    table.addCell(String.valueOf(item.getQuantity()));
                    table.addCell("₹" + String.format("%.2f", item.getPrice()));
                    table.addCell("₹" + String.format("%.2f", item.getTotalAmount()));
                }
            }

            document.add(table);
            document.add(new Paragraph(" "));
            document.add(new Paragraph("TOTAL AMOUNT: ₹" + String.format("%.2f", order.getTotalAmount()))
                    .setBold()
                    .setFontSize(16)
                    .setTextAlignment(TextAlignment.RIGHT));

            document.add(new Paragraph(" "));
            document.add(new Paragraph("Thank you for your purchase!")
                    .setTextAlignment(TextAlignment.CENTER));

            document.close();
            return baos.toByteArray();
            
        } catch (Exception e) {
            throw new RuntimeException("Error generating invoice: " + e.getMessage(), e);
        }
    }
}