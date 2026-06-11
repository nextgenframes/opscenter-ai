"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, MessageSquareText, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import {
  type BandMessage,
  createBandRoom,
  getRoomMessages,
  handoffTask,
  postAgentMessage,
} from "@/lib/band-room";
import { demoScenarios, scenarioAgents, scenarioDefaults } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type AgentStatus = "waiting" | "running" | "complete";

type ScenarioAgentState = {
  name: string;
  analyzed: string;
  output: string;
  status: AgentStatus;
};

const initialAgents: ScenarioAgentState[] = scenarioAgents.map((agent) => ({
  ...agent,
  status: "waiting",
}));

const statusStyles: Record<AgentStatus, string> = {
  waiting: "border-slate-200 bg-slate-50 text-slate-500 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-400",
  running: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-100",
  complete: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-100",
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function ScenarioInput() {
  const router = useRouter();
  const [text, setText] = useState(scenarioDefaults.join("\n"));
  const [agents, setAgents] = useState<ScenarioAgentState[]>(initialAgents);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [roomMessages, setRoomMessages] = useState<BandMessage[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  async function runAgents(scenarioText = text) {
    setIsRunning(true);
    setText(scenarioText);
    setAgents(initialAgents);
    setRoomMessages([]);

    const room = createBandRoom(scenarioText);
    setRoomId(room.roomId);

    postAgentMessage(room.roomId, "User Scenario", "Scenario posted to Band Agent Room.", {
      scenario: scenarioText,
      task: "Coordinate staffing, scheduling, incident review, risk scoring, and executive summary.",
    });
    setRoomMessages(getRoomMessages(room.roomId));

    for (let index = 0; index < initialAgents.length; index += 1) {
      const agent = initialAgents[index];
      const priorAgent = initialAgents[index - 1];
      const nextAgent = initialAgents[index + 1];

      setAgents((current) =>
        current.map((agent, agentIndex) => ({
          ...agent,
          status:
            agentIndex < index ? "complete" : agentIndex === index ? "running" : "waiting",
        })),
      );

      postAgentMessage(room.roomId, agent.name, `${agent.name} started analysis.`, {
        inputFrom: priorAgent?.name ?? "User Scenario",
        analyzing: agent.analyzed,
        sharedContext: priorAgent?.output ?? scenarioText,
      });
      setRoomMessages(getRoomMessages(room.roomId));

      await sleep(850);

      postAgentMessage(room.roomId, agent.name, agent.output, {
        status: "complete",
        confidence: 84 + index * 2,
        outputSummary: agent.output,
      });

      if (nextAgent) {
        const handoff = handoffTask(agent.name, nextAgent.name, nextAgent.analyzed, {
          priorOutput: agent.output,
          nextTask: nextAgent.analyzed,
        });

        postAgentMessage(room.roomId, `${agent.name} → ${nextAgent.name}`, handoff.message, {
          ...handoff.context,
          task: handoff.task,
        });
      }

      setRoomMessages(getRoomMessages(room.roomId));
      setAgents((current) =>
        current.map((agent, agentIndex) => ({
          ...agent,
          status: agentIndex <= index ? "complete" : "waiting",
        })),
      );
      await sleep(250);
    }

    postAgentMessage(room.roomId, "Band Room", "All agents completed shared context handoff.", {
      finalState: "ready_for_executive_review",
      roomId: room.roomId,
    });
    setRoomMessages(getRoomMessages(room.roomId));

    window.sessionStorage.setItem(
      "opscenter:lastRun",
      JSON.stringify({
        problem: scenarioText,
        agents: initialAgents.map((agent) => ({ ...agent, status: "complete" })),
        completedAt: new Date().toISOString(),
        roomId: room.roomId,
        roomMessages: getRoomMessages(room.roomId),
      }),
    );

    router.push("/agent-run-result");
  }

  return (
    <Card className="rounded-lg border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-2xl dark:shadow-black/20">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-xl text-slate-950 dark:text-white">Scenario Description</CardTitle>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Paste staffing, route, incident, and constraint notes.
            </p>
          </div>
          <Badge className="rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-100 dark:hover:bg-emerald-500/15">
            Mock mode
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          disabled={isRunning}
          className="min-h-40 resize-none rounded-lg border-slate-200 bg-white font-mono text-sm leading-6 text-slate-950 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-600 md:min-h-56"
          placeholder="Describe callouts, incidents, route constraints, required coverage..."
        />
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            onClick={() => runAgents()}
            disabled={isRunning || !text.trim()}
            className="rounded-md bg-emerald-700 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            {isRunning ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {isRunning ? "Agents Running" : "Run Agents"}
          </Button>
        </div>

        <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-400/20 dark:bg-slate-950/55">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-400/25">
                <MessageSquareText className="size-4" />
              </div>
              <div>
                <p className="font-medium text-slate-950 dark:text-white">Band Agent Room</p>
                <p className="text-xs text-slate-500">
                  {roomId ? `Room ${roomId}` : "Waiting for scenario run"}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="rounded-md border-emerald-200 text-emerald-800 dark:border-emerald-400/20 dark:text-emerald-100">
              {roomMessages.length} messages
            </Badge>
          </div>

          <ScrollArea className="mt-4 h-72 rounded-md border border-slate-200 bg-white dark:border-white/10 dark:bg-black/20">
            <div className="space-y-3 p-3">
              {roomMessages.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Agent messages, shared context, and task handoffs appear here in real time.
                </p>
              ) : (
                roomMessages.map((message) => (
                  <div key={message.id} className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.035]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-slate-950 dark:text-white">{message.agentName}</p>
                      <span className="font-mono text-[11px] text-slate-500">
                        {new Date(message.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{message.message}</p>
                    <div className="mt-3 rounded-md bg-white p-2 font-mono text-[11px] leading-5 text-emerald-800 dark:bg-slate-950/70 dark:text-emerald-100">
                      {JSON.stringify(message.context, null, 2)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="mt-6 grid gap-3">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className={cn("rounded-lg border p-4 transition", statusStyles[agent.status])}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {agent.status === "running" ? (
                    <Loader2 className="size-4 animate-spin text-emerald-700 dark:text-emerald-200" />
                  ) : agent.status === "complete" ? (
                    <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-200" />
                  ) : (
                    <span className="size-4 rounded-full border border-slate-600" />
                  )}
                  <p className="font-medium text-slate-950 dark:text-white">{agent.name}</p>
                </div>
                <Badge variant="outline" className={cn("rounded-md capitalize", statusStyles[agent.status])}>
                  {agent.status}
                </Badge>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="text-slate-500">Analyzed: </span>
                {agent.analyzed}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="text-slate-500">Output: </span>
                {agent.status === "complete" ? agent.output : "Awaiting analysis."}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {demoScenarios.map((scenario) => (
            <div
              key={scenario.title}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/45"
            >
              <p className="font-medium text-slate-950 dark:text-white">{scenario.title}</p>
              <p className="mt-2 min-h-24 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {scenario.description}
              </p>
              <Button
                type="button"
                onClick={() => runAgents(scenario.description)}
                disabled={isRunning}
                variant="outline"
                className="mt-4 w-full rounded-md border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-100 dark:hover:bg-emerald-500/20"
              >
                {isRunning ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                Run Demo
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
