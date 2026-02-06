require("dotenv").config();

/**
 * Printer configuration module
 * Loads and validates printer configuration from environment variables
 */
class PrinterConfig {
  constructor() {
    this.printerType = process.env.PRINTER_TYPE || "EPSON";
    this.useNetworkPrinter = !!process.env.PRINTER_NETWORK_IP;
    
    // Network configuration
    this.networkIp = process.env.PRINTER_NETWORK_IP;
    this.networkPort = process.env.PRINTER_NETWORK_PORT || "9100";
    
    // USB configuration
    this.vendorId = null;
    this.productId = null;
    
    if (!this.useNetworkPrinter) {
      if (!process.env.PRINTER_VENDOR_ID || !process.env.PRINTER_PRODUCT_ID) {
        throw new Error(
          "For USB mode: PRINTER_VENDOR_ID and PRINTER_PRODUCT_ID environment variables are required. " +
            "For network mode: Set PRINTER_NETWORK_IP instead."
        );
      }
      this.vendorId = parseInt(process.env.PRINTER_VENDOR_ID, 16);
      this.productId = parseInt(process.env.PRINTER_PRODUCT_ID, 16);
    }
  }

  getPrinterType() {
    return this.printerType;
  }

  isNetworkMode() {
    return this.useNetworkPrinter;
  }

  getNetworkConfig() {
    return {
      ip: this.networkIp,
      port: this.networkPort,
    };
  }

  getUsbConfig() {
    return {
      vendorId: this.vendorId,
      productId: this.productId,
    };
  }

  getInterfaceString() {
    if (this.useNetworkPrinter) {
      return `tcp://${this.networkIp}:${this.networkPort}`;
    } else {
      return `usb://${this.vendorId.toString(16).padStart(4, "0")}:${this.productId.toString(16).padStart(4, "0")}`;
    }
  }

  getStatusInfo() {
    const status = {
      type: this.printerType,
      mode: this.useNetworkPrinter ? "network" : "usb",
      interface: this.getInterfaceString(),
    };

    if (this.useNetworkPrinter) {
      status.network_ip = this.networkIp;
      status.network_port = this.networkPort;
    } else {
      status.vendor_id = `0x${this.vendorId.toString(16)}`;
      status.product_id = `0x${this.productId.toString(16)}`;
    }

    return status;
  }
}

module.exports = PrinterConfig;

