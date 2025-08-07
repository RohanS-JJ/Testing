/**
 * @NScriptType MapReduceScript
 * @NApiVersion 2.0
 */

define(['N/runtime', 'N/record', 'N/log', 'N/search'], function(runtime, record, log, search) {

    function getInputData(context) {
        // Load customers dynamically via saved search or create your own search here.
        // For example, search for customers who need sales orders created.
        var customerSearch = search.create({
            type: search.Type.CUSTOMER,
            filters: [
                // Add any filters you want here, or leave empty for all customers
            ],
            columns: ['internalid']
        });

        return customerSearch;
        // Returning a search object returns an iterator for the map stage
    }

    function map(context) {
        try {
            var searchResult = JSON.parse(context.value);
            var customerId = searchResult.id; // internalid of the customer

            log.debug('Processing customer', customerId);

            var rec = record.create({
                type: record.Type.SALES_ORDER,
                isDynamic: true
            });

            rec.setValue({
                fieldId: 'entity',
                value: customerId
            });

            rec.selectNewLine({
                sublistId: 'item'
            });

            rec.setCurrentSublistValue({
                sublistId: 'item',
                fieldId: 'item',
                value: 102  // Example item id, change as needed
            });

            rec.setCurrentSublistValue({
                sublistId: 'item',
                fieldId: 'quantity',
                value: 7  // Example quantity, change as needed
            });

            rec.commitLine({
                sublistId: 'item'
            });

            var recId = rec.save();

            log.debug({
                title: 'Sales Order Created',
                details: 'Sales Order ID: ' + recId + ' for Customer ID: ' + customerId
            });

        } catch (e) {
            log.error({
                title: 'Error processing record in map',
                details: e.toString()
            });
        }
    }

    function summarize(summary) {
        log.audit({
            title: 'Usage Consumed',
            details: summary.usage
        });

        log.audit({
            title: 'Concurrency',
            details: summary.concurrency
        });

        log.audit({
            title: 'Number of Yields',
            details: summary.yields
        });

        summary.output.iterator().each(function(key, value) {
            log.audit('Output', key + ': ' + value);
            return true;
        });

        if (summary.inputSummary.error) {
            log.error('Input Error', summary.inputSummary.error);
        }

        summary.mapSummary.errors.iterator().each(function(key, error, executionNo) {
            log.error('Map Error for key ' + key + ' (execution ' + executionNo + ')', error);
            return true;
        });
    }

    return {
        getInputData: getInputData,
        map: map,
        summarize: summarize
    };
});
  