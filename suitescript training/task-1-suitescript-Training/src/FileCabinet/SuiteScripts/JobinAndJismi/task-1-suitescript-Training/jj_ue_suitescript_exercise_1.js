/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/log'],
    
    (record, log) => {
        const beforeLoad = (scriptContext) => {
            try {
                
                try {
                    const vendorRec = record.create({ type: record.Type.VENDOR });
                    vendorRec.setValue({ fieldId: 'companyname', value: 'Vendor ABC123' });
                    vendorRec.setValue({ fieldId: 'subsidiary', value: 11 }); // Subsidiary ID
                    const vendorId = vendorRec.save();
                    log.debug('Vendor Created', 'Vendor ID: ' + vendorId);
                } catch (e) {
                    log.error('Error Creating Vendor', e);
                }

                
                try {
                    const soRec = record.load({
                        type: record.Type.SALES_ORDER,
                        id: 88
                    });
                    const docNum = soRec.getValue('tranid');
                    const custName = soRec.getText('entity');
                    log.debug('Sales Order Details', `Doc#: ${docNum}, Customer: ${custName}`);
                } catch (e) {
                    log.error('Error Loading Sales Order', e);
                }

                
                try {
                    const custRec = record.load({
                        type: record.Type.CUSTOMER,
                        id: 1670
                    });
                    custRec.setValue({ fieldId: 'salesrep', value: -5 }); 
                    const custId = custRec.save();
                    log.debug('Customer Updated', 'Customer ID: ' + custId);
                } catch (e) {
                    log.error('Error Updating Customer', e);
                }

                
                try {
                    const loadRec = record.load({
                        type: record.Type.CUSTOMER,
                        id: 1670 // Customer ID
                    });
                    const name = loadRec.getValue('companyname');
                    log.debug('Loaded Record', `Name: ${name}`);
                } catch (e) {
                    log.error('Error Loading Customer Record', e);
                }

                
                /*try {
                    const salesOrder = record.create({ type: record.Type.SALES_ORDER });
                    salesOrder.setValue({ fieldId: 'entity', value: 100 }); // Customer ID
                    salesOrder.setSublistValue({ sublistId: 'item', fieldId: 'item', line: 0, value: 123 }); // Item ID
                    salesOrder.setSublistValue({ sublistId: 'item', fieldId: 'quantity', line: 0, value: 1 });
                    const soId = salesOrder.save();
                    log.debug('Sales Order Created', 'SO ID: ' + soId);
                } catch (e) {
                    log.error('Error Creating Sales Order', e);
                }*/


                try {
                    const purchaseOrder = record.create({ type: record.Type.PURCHASE_ORDER });
                    purchaseOrder.setValue({ fieldId: 'entity', value: 1671 }); // Vendor ID
                    purchaseOrder.setSublistValue({ sublistId: 'item', fieldId: 'item', line: 0, value: 349 }); // Item ID
                    purchaseOrder.setSublistValue({ sublistId: 'item', fieldId: 'quantity', line: 0, value: 500 });
                    const poId = purchaseOrder.save();
                    log.debug('Purchase Order Created', 'PO ID: ' + poId);
                } catch (e) {
                    log.error('Error Creating Purchase Order', e);
                }

            } catch (mainError) {
                log.error('Error in beforeLoad', mainError);
            }
        }

        const beforeSubmit = (scriptContext) => {
            // No beforeSubmit logic for now
        }

        const afterSubmit = (scriptContext) => {
            try {
                // 7️⃣ Delete Contact Record
                try {
                    record.delete({
                        type: record.Type.CONTACT,
                        id: 202 // Contact ID
                    });
                    log.debug('Contact Deleted', 'Contact ID: 202');
                } catch (e) {
                    log.error('Error Deleting Contact', e);
                }
            } catch (mainError) {
                log.error('Error in afterSubmit', mainError);
            }
        }

        return { beforeLoad, beforeSubmit, afterSubmit }
    });
