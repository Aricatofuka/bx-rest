import type { BXRestNavvy } from 'bx-rest'
import { CLIENT_METHODS } from '../generated/clientMethods'

interface ReadMethodDefinition<Rest extends string = string, Params extends object = object> {
  rest: Rest
  defaultParams: Params
  invoke(client: BXRestNavvy, params: Params): unknown
}

/**
 * Defining a method this way checks its default parameters against the public
 * client signature. Keep required read methods here instead of relying on a
 * string based method lookup.
 */
function defineReadMethod<const Rest extends string, const Params extends object>(
  rest: Rest,
  defaultParams: Params,
  invoke: (client: BXRestNavvy, params: Params) => unknown,
): ReadMethodDefinition<Lowercase<Rest>, Params> {
  return {
    rest: rest.toLowerCase() as Lowercase<Rest>,
    defaultParams,
    invoke: (client, params) => invoke(client, params as Params),
  }
}

export const REQUIRED_READ_METHODS = [
  defineReadMethod('booking.v1.booking.client.list', { bookingId: 1 }, (client, params) =>
    client.booking.v1.booking.client.list(params)),
  defineReadMethod('booking.v1.booking.externalData.list', { bookingId: 1 }, (client, params) =>
    client.booking.v1.booking.externalData.list(params)),
  defineReadMethod('booking.v1.resource.get', { id: 1 }, (client, params) =>
    client.booking.v1.resource.get(params)),
  defineReadMethod('booking.v1.resource.slots.list', { resourceId: 1 }, (client, params) =>
    client.booking.v1.resource.slots.list(params)),
  defineReadMethod('booking.v1.waitlist.client.list', { waitListId: 1 }, (client, params) =>
    client.booking.v1.waitlist.client.list(params)),
  defineReadMethod('booking.v1.waitlist.externalData.list', { waitListId: 1 }, (client, params) =>
    client.booking.v1.waitlist.externalData.list(params)),
  defineReadMethod('booking.v1.waitlist.get', { id: 1 }, (client, params) =>
    client.booking.v1.waitlist.get(params)),

  defineReadMethod('catalog.extra.get', { id: 1 }, (client, params) => client.catalog.extra.get(params)),
  defineReadMethod('catalog.price.get', { id: 1 }, (client, params) => client.catalog.price.get(params)),
  defineReadMethod('catalog.product.get', { id: 1 }, (client, params) => client.catalog.product.get(params)),
  defineReadMethod('catalog.product.list', {
    select: ['id', 'iblockId'] as ['id', 'iblockId'],
    filter: { iblockId: 2 },
  }, (client, params) => client.catalog.product.list(params)),
  defineReadMethod('catalog.product.getFieldsByFilter', { filter: { iblockId: 2 } }, (client, params) =>
    client.catalog.product.getFieldsByFilter(params)),
  defineReadMethod('catalog.product.offer.get', { id: 1 }, (client, params) =>
    client.catalog.product.offer.get(params)),
  defineReadMethod('catalog.product.offer.getFieldsByFilter', { filter: { iblockId: 2 } }, (client, params) =>
    client.catalog.product.offer.getFieldsByFilter(params)),
  defineReadMethod('catalog.product.service.get', { id: 1 }, (client, params) =>
    client.catalog.product.service.get(params)),
  defineReadMethod('catalog.product.service.getFieldsByFilter', { filter: { iblockId: 2 } }, (client, params) =>
    client.catalog.product.service.getFieldsByFilter(params)),
  defineReadMethod('catalog.product.sku.get', { id: 1 }, (client, params) =>
    client.catalog.product.sku.get(params)),
  defineReadMethod('catalog.product.sku.getFieldsByFilter', { filter: { iblockId: 2 } }, (client, params) =>
    client.catalog.product.sku.getFieldsByFilter(params)),
  defineReadMethod('catalog.productImage.get', { productId: 1, id: 1 }, (client, params) =>
    client.catalog.productImage.get(params)),
  defineReadMethod('catalog.productImage.list', { productId: 1 }, (client, params) =>
    client.catalog.productImage.list(params)),
  defineReadMethod('catalog.productPropertySection.get', { propertyId: 1 }, (client, params) =>
    client.catalog.productPropertySection.get(params)),
  defineReadMethod('catalog.ratio.get', { id: 1 }, (client, params) => client.catalog.ratio.get(params)),
  defineReadMethod('catalog.roundingRule.get', { id: 1 }, (client, params) => client.catalog.roundingRule.get(params)),
  defineReadMethod('catalog.section.get', { id: 1 }, (client, params) => client.catalog.section.get(params)),
  defineReadMethod('catalog.storeProduct.get', { id: 1 }, (client, params) => client.catalog.storeProduct.get(params)),

  defineReadMethod('crm.activity.badge.get', { code: 'bx-rest-check' }, (client, params) =>
    client.crm.activity.badge.get(params)),
  defineReadMethod('crm.activity.binding.list', { activityId: 1 }, (client, params) =>
    client.crm.activity.binding.list(params)),
  defineReadMethod('crm.activity.configurable.get', { id: 1 }, (client, params) =>
    client.crm.activity.configurable.get(params)),
  defineReadMethod('crm.activity.layout.blocks.get', { entityTypeId: 2, entityId: 1 }, (client, params) =>
    client.crm.activity.layout.blocks.get(params)),
  defineReadMethod('crm.category.fields', { entityTypeId: 2 }, (client, params) =>
    client.crm.category.fields(params)),
  defineReadMethod('crm.category.get', { entityTypeId: 2, id: 1 }, (client, params) =>
    client.crm.category.get(params)),
  defineReadMethod('crm.category.list', { entityTypeId: 2 }, (client, params) =>
    client.crm.category.list(params)),
  defineReadMethod('crm.documentgenerator.document.getfields', { id: 1 }, (client, params) =>
    client.crm.documentGenerator.document.getFields(params)),
  defineReadMethod('crm.documentgenerator.template.get', { templateId: 1 }, (client, params) =>
    client.crm.documentGenerator.template.get(params)),
  defineReadMethod('crm.documentgenerator.template.getfields', { templateId: 1, entityTypeId: 2 }, (client, params) =>
    client.crm.documentGenerator.template.getFields(params)),
  defineReadMethod('crm.item.delivery.get', { id: 1 }, (client, params) => client.crm.item.delivery.get(params)),
  defineReadMethod('crm.item.delivery.list', { entityId: 1, entityTypeId: 2 }, (client, params) =>
    client.crm.item.delivery.list(params)),
  defineReadMethod('crm.item.payment.delivery.list', { paymentId: 1 }, (client, params) =>
    client.crm.item.payment.delivery.list(params)),
  defineReadMethod('crm.item.payment.get', { id: 1 }, (client, params) => client.crm.item.payment.get(params)),
  defineReadMethod('crm.item.payment.list', { entityId: 1, entityTypeId: 2 }, (client, params) =>
    client.crm.item.payment.list(params)),
  defineReadMethod('crm.item.payment.product.list', { paymentId: 1 }, (client, params) =>
    client.crm.item.payment.product.list(params)),
  defineReadMethod('crm.item.productrow.get', { id: 1 }, (client, params) =>
    client.crm.item.productRow.get(params)),
  defineReadMethod('crm.stagehistory.list', { entityTypeId: 2 }, (client, params) =>
    client.crm.stageHistory.list(params)),
  defineReadMethod('crm.timeline.icon.get', { code: 'bx-rest-check' }, (client, params) =>
    client.crm.timeline.icon.get(params)),
  defineReadMethod('crm.timeline.layout.blocks.get', { entityTypeId: 2, entityId: 1, timelineId: 1 }, (client, params) =>
    client.crm.timeline.layout.blocks.get(params)),
  defineReadMethod('crm.timeline.logmessage.get', { id: 1 }, (client, params) =>
    client.crm.timeline.logMessage.get(params)),
  defineReadMethod('crm.timeline.logmessage.list', { entityTypeId: 2, entityId: 1 }, (client, params) =>
    client.crm.timeline.logMessage.list(params)),
  defineReadMethod('crm.timeline.logo.get', { code: 'bx-rest-check' }, (client, params) =>
    client.crm.timeline.logo.get(params)),
  defineReadMethod('crm.timeline.note.get', {
    ownerTypeId: 2,
    ownerId: 1,
    itemType: 1 as const,
    itemId: 1,
  }, (client, params) => client.crm.timeline.note.get(params)),

  defineReadMethod('documentgenerator.document.get', { id: 1 }, (client, params) =>
    client.documentGenerator.document.get(params)),
  defineReadMethod('documentgenerator.document.getfields', { id: 1 }, (client, params) =>
    client.documentGenerator.document.getFields(params)),
  defineReadMethod('documentgenerator.region.get', { id: 1 }, (client, params) =>
    client.documentGenerator.region.get(params)),
  defineReadMethod('documentgenerator.template.get', { templateId: 1 }, (client, params) =>
    client.documentGenerator.template.get(params)),
  defineReadMethod('documentgenerator.template.getfields', { templateId: 1 }, (client, params) =>
    client.documentGenerator.template.getFields(params)),

  defineReadMethod('sale.basketitem.get', { id: 1 }, (client, params) => client.sale.basketItem.get(params)),
  defineReadMethod('sale.basketproperties.get', { id: 1 }, (client, params) => client.sale.basketProperties.get(params)),
  defineReadMethod('sale.order.get', { id: 1 }, (client, params) => client.sale.order.get(params)),
  defineReadMethod('sale.payment.get', { id: 1 }, (client, params) => client.sale.payment.get(params)),
  defineReadMethod('sale.paymentitembasket.get', { id: 1 }, (client, params) => client.sale.paymentItemBasket.get(params)),
  defineReadMethod('sale.paymentitemshipment.get', { id: 1 }, (client, params) => client.sale.paymentItemShipment.get(params)),
  defineReadMethod('sale.propertyvalue.get', { id: 1 }, (client, params) => client.sale.propertyValue.get(params)),
  defineReadMethod('sale.propertyvariant.get', { id: 1 }, (client, params) => client.sale.propertyVariant.get(params)),
  defineReadMethod('sale.shipment.get', { id: 1 }, (client, params) => client.sale.shipment.get(params)),
  defineReadMethod('sale.shipmentitem.get', { id: 1 }, (client, params) => client.sale.shipmentItem.get(params)),
  defineReadMethod('sale.shipmentproperty.get', { id: 1 }, (client, params) => client.sale.shipmentProperty.get(params)),
  defineReadMethod('sale.shipmentpropertyvalue.get', { id: 1 }, (client, params) => client.sale.shipmentPropertyValue.get(params)),

  defineReadMethod('tasks.flow.flow.get', { flowId: 1 }, (client, params) => client.tasks.flow.Flow.get(params)),
  defineReadMethod('tasks.task.history.list', { taskId: 1 }, (client, params) => client.tasks.task.history.list(params)),
  defineReadMethod('tasks.task.result.list', { taskId: 1 }, (client, params) => client.tasks.task.result.list(params)),
  defineReadMethod('tasks.template.checklist.get', { templateId: 1, checkListItemId: 1 }, (client, params) =>
    client.tasks.template.checklist.get(params)),
  defineReadMethod('tasks.template.checklist.list', { templateId: 1 }, (client, params) =>
    client.tasks.template.checklist.list(params)),
  defineReadMethod('tasks.template.get', { templateId: 1 }, (client, params) => client.tasks.template.get(params)),

  defineReadMethod('timeman.schedule.get', { id: 1 }, (client, params) => client.timeMan.schedule.get(params)),
  defineReadMethod('vote.attachedvote.get', { moduleId: 'iblock', entityType: 'element', entityId: 1 }, (client, params) =>
    client.vote.AttachedVote.get(params)),
] as const

type RequiredParamShape<Value> = Value extends readonly unknown[]
  ? RequiredParamShape<Value[number]>[]
  : Value extends object
    ? { -readonly [Key in keyof Value]-?: RequiredParamShape<Value[Key]> }
    : Value extends string
      ? string
      : Value extends number
        ? number
        : Value extends boolean
          ? boolean
          : Value

/** Required method keys and parameter fields that the demo must configure with test defaults. */
export type RequiredReadMethodParams = {
  [Definition in (typeof REQUIRED_READ_METHODS)[number] as Definition['rest']]: RequiredParamShape<Definition['defaultParams']>
}

export function readMethodFor(rest: string | undefined): ReadMethodDefinition | undefined {
  return rest ? REQUIRED_READ_METHODS.find(method => method.rest === rest.toLowerCase()) : undefined
}

/** Full method registry; the generated snapshot includes every public bx-rest client method. */
export const METHOD_CHECK_METHODS = CLIENT_METHODS.map(method => ({
  ...method,
  requiredRead: readMethodFor('rest' in method ? method.rest : undefined),
}))
