"""Base64 Codec für EZAIoT DP 30 (32/33-Byte Wochenplan) und DP 106 (8/9-Byte Display)."""
from __future__ import annotations

import base64
from dataclasses import dataclass, field
from datetime import time
import struct


@dataclass
class ScheduleSlot:
    hour: int = 6
    minute: int = 0
    temp: float = 20.0

    @property
    def as_time(self) -> time:
        return time(hour=max(0, min(23, self.hour)), minute=max(0, min(59, self.minute)))


@dataclass
class ThermostatState:
    slots: list[ScheduleSlot] = field(default_factory=lambda: [ScheduleSlot() for _ in range(8)])
    dp30_prefix: bytes = b""
    dim_start: time = field(default_factory=lambda: time(20, 0))
    dim_end: time = field(default_factory=lambda: time(8, 0))
    brightness: int = 1
    auto_dim: bool = True
    dp106_prefix: bytes = b""


def decode_dp30(b64_str: str | None) -> tuple[list[ScheduleSlot], bytes] | None:
    """Dekodiert 32- oder 33-Byte Base64 Wochenplan (optionales 1-Byte-Präfix + 8 Slots x 4 Bytes)."""
    if not b64_str or b64_str in ("unknown", "unavailable", "None"):
        return None
    try:
        raw = base64.b64decode(b64_str.strip())
    except Exception:
        return None

    if len(raw) not in (32, 33):
        return None

    prefix = raw[0:1] if len(raw) == 33 else b""
    payload = raw[1:] if len(raw) == 33 else raw

    slots: list[ScheduleSlot] = []
    for i in range(8):
        hour, minute, temp_raw = struct.unpack_from(">BBH", payload, i * 4)
        slots.append(
            ScheduleSlot(
                hour=max(0, min(23, hour)),
                minute=max(0, min(59, minute)),
                temp=round(temp_raw / 10.0, 1),
            )
        )
    return slots, prefix


def encode_dp30(slots: list[ScheduleSlot], prefix: bytes = b"") -> str:
    """Kodiert 8 Slots (mit optionalem 1-Byte-Präfix) in Base64."""
    buf = bytearray(32)
    for i in range(8):
        slot = slots[i]
        hour = max(0, min(23, int(slot.hour)))
        minute = max(0, min(59, int(slot.minute)))
        temp_raw = max(50, min(350, int(round(slot.temp * 10))))
        struct.pack_into(">BBH", buf, i * 4, hour, minute, temp_raw)
    return base64.b64encode(prefix + bytes(buf)).decode("ascii")


def decode_dp106(b64_str: str | None) -> dict | None:
    """Dekodiert 8- oder 9-Byte Base64 Display-/Dimmer-Einstellung."""
    if not b64_str or b64_str in ("unknown", "unavailable", "None"):
        return None
    try:
        raw = base64.b64decode(b64_str.strip())
    except Exception:
        return None

    if len(raw) not in (8, 9):
        return None

    prefix = raw[0:1] if len(raw) == 9 else b""
    payload = raw[1:] if len(raw) == 9 else raw

    start_min, end_min, _reserved, brightness, auto_byte = struct.unpack(">HHHBB", payload)
    start_h, start_m = divmod(start_min % 1440, 60)
    end_h, end_m = divmod(end_min % 1440, 60)

    return {
        "dim_start": time(start_h, start_m),
        "dim_end": time(end_h, end_m),
        "brightness": max(1, min(100, int(brightness))),
        "auto_dim": bool(auto_byte),
        "prefix": prefix,
    }


def encode_dp106(state: ThermostatState) -> str:
    """Kodiert Display-/Dimmer-Einstellung (inkl. Präfix-Byte) in Base64."""
    start_min = state.dim_start.hour * 60 + state.dim_start.minute
    end_min = state.dim_end.hour * 60 + state.dim_end.minute
    brightness = max(1, min(100, int(state.brightness)))
    auto_byte = 1 if state.auto_dim else 0

    payload = struct.pack(">HHHBB", start_min, end_min, 0, brightness, auto_byte)
    return base64.b64encode(state.dp106_prefix + payload).decode("ascii")