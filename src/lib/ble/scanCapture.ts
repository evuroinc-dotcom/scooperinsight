/**
 * EVURO INC — BLE Capture Service
 * Reads the 128-band NIR spectral matrix from ScooperLeash hardware via Web Bluetooth.
 */

const NIR_SERVICE_UUID        = "0000fe00-0000-1000-8000-00805f9b34fb";
const SPECTRAL_CHAR_UUID      = "0000fe01-0000-1000-8000-00805f9b34fb";
const DEVICE_META_CHAR_UUID   = "0000fe02-0000-1000-8000-00805f9b34fb";

export interface BLEScanPacket {
  spectralMatrix: number[];   // 128 floats, 700–2500nm
  deviceId:       string;
  modelVersion:   string;
  ambientTemp:    number;
  bagLotId:       string | null;
  capturedAt:     Date;
}

export async function captureScanFromDevice(): Promise<BLEScanPacket> {
  if (typeof window === 'undefined' || !navigator.bluetooth) {
    throw new Error("Web Bluetooth is not supported in this environment.");
  }

  // Request BLE device — filters to ScooperLeash service UUID
  const device = await navigator.bluetooth.requestDevice({
    filters: [{ services: [NIR_SERVICE_UUID] }],
    optionalServices: [NIR_SERVICE_UUID],
  });

  const server  = await device.gatt!.connect();
  const service = await server.getPrimaryService(NIR_SERVICE_UUID);

  // Read spectral matrix characteristic
  const spectralChar = await service.getCharacteristic(SPECTRAL_CHAR_UUID);
  const spectralBuf  = await spectralChar.readValue();

  // Firmware sends 128 × float32 = 512 bytes, little-endian
  const spectralMatrix: number[] = [];
  for (let i = 0; i < 128; i++) {
    spectralMatrix.push(spectralBuf.getFloat32(i * 4, true));
  }

  // Read device metadata characteristic
  const metaChar = await service.getCharacteristic(DEVICE_META_CHAR_UUID);
  const metaBuf  = await metaChar.readValue();
  const decoder  = new TextDecoder();
  const meta     = JSON.parse(decoder.decode(metaBuf)) as {
    deviceId:     string;
    modelVersion: string;
    ambientTemp:  number;
    bagLotId:     string | null;
  };

  device.gatt!.disconnect();

  return {
    spectralMatrix,
    deviceId:     meta.deviceId,
    modelVersion: meta.modelVersion,
    ambientTemp:  meta.ambientTemp,
    bagLotId:     meta.bagLotId,
    capturedAt:   new Date(),
  };
}
