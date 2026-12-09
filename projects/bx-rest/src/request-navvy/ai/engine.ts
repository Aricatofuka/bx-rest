import { Navvy } from '../../services/navvy'
import type {
  iBXRestAiEngineListResult,
  iBXRestParamAiEngineList,
  iBXRestParamAiEngineRegister,
  iBXRestParamAiEngineUnregister
} from '../../typification/rest/ai/engine'
import { $ai, $engine, $list, $register, $unregister } from '../../consts/part-name-methods'

export class BXRestNavvyAiEngine {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список зарегистрированных AI-сервисов
   * @see https://apidocs.bitrix24.ru/api-reference/ai/ai-engine-list.html
   */
  list(param: iBXRestParamAiEngineList = {}) {
    return this.Navvy.simple<
      iBXRestAiEngineListResult,
      iBXRestAiEngineListResult,
      iBXRestParamAiEngineList
    >([$ai, $engine, $list], param)
  }

  /**
   * Регистрирует пользовательский AI-сервис
   * @see https://apidocs.bitrix24.ru/api-reference/ai/ai-engine-register.html
   */
  register(param: iBXRestParamAiEngineRegister) {
    return this.Navvy.simple<number, number, iBXRestParamAiEngineRegister>(
      [$ai, $engine, $register], param
    )
  }

  /**
   * Удаляет зарегистрированный AI-сервис
   * @see https://apidocs.bitrix24.ru/api-reference/ai/ai-engine-unregister.html
   */
  unregister(param: iBXRestParamAiEngineUnregister) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamAiEngineUnregister>(
      [$ai, $engine, $unregister], param
    )
  }
}

