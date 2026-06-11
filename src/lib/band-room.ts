export type BandContext = Record<string, string | number | boolean | string[]>;

export type BandMessage = {
  id: string;
  roomId: string;
  agentName: string;
  message: string;
  context: BandContext;
  createdAt: string;
  type: "message" | "handoff";
};

export type BandRoom = {
  roomId: string;
  scenario: string;
  messages: BandMessage[];
  createdAt: string;
};

export type BandHandoff = {
  fromAgent: string;
  toAgent: string;
  task: string;
  context: BandContext;
  message: string;
};

const bandRooms = new Map<string, BandRoom>();

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createBandRoom(scenario: string): BandRoom {
  const room: BandRoom = {
    roomId: createId("band-room"),
    scenario,
    messages: [],
    createdAt: new Date().toISOString(),
  };

  bandRooms.set(room.roomId, room);
  return room;
}

export function postAgentMessage(
  roomId: string,
  agentName: string,
  message: string,
  context: BandContext,
): BandMessage {
  const room = bandRooms.get(roomId);

  if (!room) {
    throw new Error(`Band room not found: ${roomId}`);
  }

  const bandMessage: BandMessage = {
    id: createId("band-msg"),
    roomId,
    agentName,
    message,
    context,
    createdAt: new Date().toISOString(),
    type: "message",
  };

  room.messages.push(bandMessage);
  return bandMessage;
}

export function getRoomMessages(roomId: string): BandMessage[] {
  return [...(bandRooms.get(roomId)?.messages ?? [])];
}

export function handoffTask(
  fromAgent: string,
  toAgent: string,
  task: string,
  context: BandContext,
): BandHandoff {
  return {
    fromAgent,
    toAgent,
    task,
    context,
    message: `${fromAgent} handed off "${task}" to ${toAgent}.`,
  };
}
