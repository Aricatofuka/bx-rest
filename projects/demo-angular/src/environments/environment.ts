import type { ClientRestMethod, RequiredReadMethodParams } from 'bx-rest-demo-shared/method-check'

/**
 * Параметры для вкладки «Проверка методов».
 *
 * Значения здесь попадут в браузерную сборку. Указывайте только параметры
 * методов (например, ID записей), никогда не токены и не URL вебхуков.
 */
export const environment = {
  methodCheckParams: {
    'booking.v1.booking.client.list': { bookingId: 1 },
    'booking.v1.booking.externaldata.list': { bookingId: 1 },
    'booking.v1.resource.get': { id: 1 },
    'booking.v1.resource.slots.list': { resourceId: 1 },
    'booking.v1.waitlist.client.list': { waitListId: 1 },
    'booking.v1.waitlist.externaldata.list': { waitListId: 1 },
    'booking.v1.waitlist.get': { id: 1 },

    'catalog.extra.get': { id: 1 },
    'catalog.price.get': { id: 1 },
    'catalog.product.get': { id: 1 },
    'catalog.product.list': { select: ['id', 'iblockId'], filter: { iblockId: 2 } },
    'catalog.product.getfieldsbyfilter': { filter: { iblockId: 2 } },
    'catalog.product.offer.get': { id: 1 },
    'catalog.product.offer.getfieldsbyfilter': { filter: { iblockId: 2 } },
    'catalog.product.service.get': { id: 1 },
    'catalog.product.service.getfieldsbyfilter': { filter: { iblockId: 2 } },
    'catalog.product.sku.get': { id: 1 },
    'catalog.product.sku.getfieldsbyfilter': { filter: { iblockId: 2 } },
    'catalog.productimage.get': { productId: 1, id: 1 },
    'catalog.productimage.list': { productId: 1 },
    'catalog.productpropertysection.get': { propertyId: 1 },
    'catalog.ratio.get': { id: 1 },
    'catalog.roundingrule.get': { id: 1 },
    'catalog.section.get': { id: 1 },
    'catalog.storeproduct.get': { id: 1 },

    'crm.activity.badge.get': { code: 'bx-rest-check' },
    'crm.activity.binding.list': { activityId: 1 },
    'crm.activity.configurable.get': { id: 1 },
    'crm.activity.layout.blocks.get': { entityTypeId: 2, entityId: 1 },
    'crm.category.fields': { entityTypeId: 2 },
    'crm.category.get': { entityTypeId: 2, id: 1 },
    'crm.category.list': { entityTypeId: 2 },
    'crm.documentgenerator.document.getfields': { id: 1 },
    'crm.documentgenerator.template.get': { templateId: 1 },
    'crm.documentgenerator.template.getfields': { templateId: 1, entityTypeId: 2 },
    'crm.item.delivery.get': { id: 1 },
    'crm.item.delivery.list': { entityId: 1, entityTypeId: 2 },
    'crm.item.payment.delivery.list': { paymentId: 1 },
    'crm.item.payment.get': { id: 1 },
    'crm.item.payment.list': { entityId: 1, entityTypeId: 2 },
    'crm.item.payment.product.list': { paymentId: 1 },
    'crm.item.productrow.get': { id: 1 },
    'crm.stagehistory.list': { entityTypeId: 2 },
    'crm.timeline.icon.get': { code: 'bx-rest-check' },
    'crm.timeline.layout.blocks.get': { entityTypeId: 2, entityId: 1, timelineId: 1 },
    'crm.timeline.logmessage.get': { id: 1 },
    'crm.timeline.logmessage.list': { entityTypeId: 2, entityId: 1 },
    'crm.timeline.logo.get': { code: 'bx-rest-check' },
    'crm.timeline.note.get': { ownerTypeId: 2, ownerId: 1, itemType: 1, itemId: 1 },

    'documentgenerator.document.get': { id: 1 },
    'documentgenerator.document.getfields': { id: 1 },
    'documentgenerator.region.get': { id: 1 },
    'documentgenerator.template.get': { templateId: 1 },
    'documentgenerator.template.getfields': { templateId: 1 },

    'sale.basketitem.get': { id: 1 },
    'sale.basketproperties.get': { id: 1 },
    'sale.order.get': { id: 1 },
    'sale.payment.get': { id: 1 },
    'sale.paymentitembasket.get': { id: 1 },
    'sale.paymentitemshipment.get': { id: 1 },
    'sale.propertyvalue.get': { id: 1 },
    'sale.propertyvariant.get': { id: 1 },
    'sale.shipment.get': { id: 1 },
    'sale.shipmentitem.get': { id: 1 },
    'sale.shipmentproperty.get': { id: 1 },
    'sale.shipmentpropertyvalue.get': { id: 1 },

    'tasks.flow.flow.get': { flowId: 1 },
    'tasks.task.history.list': { taskId: 1 },
    'tasks.task.result.list': { taskId: 1 },
    'tasks.template.checklist.get': { templateId: 1, checkListItemId: 1 },
    'tasks.template.checklist.list': { templateId: 1 },
    'tasks.template.get': { templateId: 1 },

    'timeman.schedule.get': { id: 1 },
    'vote.attachedvote.get': { moduleId: 'iblock', entityType: 'element', entityId: 1 },
  } satisfies RequiredReadMethodParams
    & Partial<Record<Lowercase<ClientRestMethod>, Readonly<Record<string, unknown>>>>,
}

