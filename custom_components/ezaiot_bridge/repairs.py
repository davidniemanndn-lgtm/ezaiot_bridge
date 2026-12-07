"""Reparaturen: Neustart nach dem Einspielen der Anpassungen in Tuya Local."""
from __future__ import annotations

from homeassistant import data_entry_flow
from homeassistant.components.repairs import ConfirmRepairFlow, RepairsFlow
from homeassistant.core import HomeAssistant

from .tuya_patch import RESTART_ISSUES


class RestartRepairFlow(ConfirmRepairFlow):
    """Bestätigen startet Home Assistant neu."""

    async def async_step_confirm(
        self, user_input: dict[str, str] | None = None
    ) -> data_entry_flow.FlowResult:
        if user_input is not None:
            self.hass.async_create_task(
                self.hass.services.async_call("homeassistant", "restart")
            )
        return await super().async_step_confirm(user_input)


async def async_create_fix_flow(
    hass: HomeAssistant, issue_id: str, data: dict | None
) -> RepairsFlow:
    if issue_id in RESTART_ISSUES:
        return RestartRepairFlow()
    return ConfirmRepairFlow()
