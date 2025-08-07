/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/search', 'N/log', 'N/record'], (search, log, record) => {
    
    const beforeLoad = (scriptContext) => {
        try {
            
            const customerSearch = search.create({
                type: search.Type.CUSTOMER,
                filters: [
                    ['subsidiary', 'anyof', '11'], 'AND',
                    ['datecreated', 'within', 'thisyear']
                ],
                columns: [
                    search.createColumn({ name: 'entityid', label: 'Customer Name' }),
                    search.createColumn({ name: 'subsidiary', label: 'Subsidiary' }),
                    search.createColumn({ name: 'salesrep', label: 'Sales Rep' }),
                    search.createColumn({ name: 'email', label: 'Email' }),
                    search.createColumn({ name: 'datecreated', label: 'Date Created' })
                ]
            });

            customerSearch.run().each(result => {
                log.debug('Customer Found', {
                    Name: result.getValue('entityid'),
                    Subsidiary: result.getText('subsidiary'),
                    SalesRep: result.getText('salesrep'),
                    Email: result.getValue('email'),
                    DateCreated: result.getValue('datecreated')
                });
                return true;
            });

           
            const invoiceSearch = search.create({
                type: search.Type.INVOICE,
                filters: [['status', 'anyof', 'CustInvc:A']],
                columns: [
                    search.createColumn({ name: 'tranid', label: 'Document Number' }),
                    search.createColumn({ name: 'trandate', label: 'Date' }),
                    search.createColumn({ name: 'entity', label: 'Customer Name' }),
                    search.createColumn({ name: 'email', join: 'customerMain', label: 'Customer Email' }),
                    search.createColumn({ name: 'amount', label: 'Amount' })
                ]
            });

            invoiceSearch.run().each(result => {
                log.debug('Invoice Found', {
                    DocumentNumber: result.getValue('tranid'),
                    Date: result.getValue('trandate'),
                    CustomerName: result.getText('entity'),
                    CustomerEmail: result.getValue({ name: 'email', join: 'customerMain' }),
                    Amount: result.getValue('amount')
                });
                return true;
            });

            
            /*Delete a Saved Search
            try {
                record.delete({
                    type: 'search',
                    id: 123
                });
                log.debug('Search Deleted', 'Search ID: 123');
            } catch (e) {
                log.error('Error Deleting Search', e);
            }

           /* // 4️⃣ Load a previously created search
            try {
                const loadedSearch = search.load({ id: 456 }); // Replace with actual search ID
                loadedSearch.run().each(result => {
                    log.debug('Loaded Search Result', JSON.stringify(result));
                    return true;
                });
            } catch (e) {
                log.error('Error Loading Search', e);
            }

            // 5️⃣ List Customers created in previous month (again)
            try {
                const repeatCustomerSearch = search.create({
                    type: search.Type.CUSTOMER,
                    filters: [['datecreated', 'within', lastMonthStart, lastMonthEnd]],
                    columns: [
                        search.createColumn({ name: 'entityid', label: 'Customer Name' }),
                        search.createColumn({ name: 'email', label: 'Email' }),
                        search.createColumn({ name: 'datecreated', label: 'Date Created' })
                    ]
                });

                repeatCustomerSearch.run().each(result => {
                    log.debug('Customer Found Again', {
                        Name: result.getValue('entityid'),
                        Email: result.getValue('email'),
                        DateCreated: result.getValue('datecreated')
                    });
                    return true;
                });
            } catch (e) {
                log.error('Error in Repeat Customer Search', e);
            }
            */

        } catch (mainError) {
            log.error('Error in beforeLoad', mainError);
        }
    };

    const beforeSubmit = (scriptContext) => {
        // No beforeSubmit logic here
    };

    return {
        beforeLoad,
        beforeSubmit
    };
});
