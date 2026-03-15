export interface TerminalLine {
  text: string;
  color?: string;
  bold?: boolean;
  link?: string;
}

export interface CommandContext {
  history: string[];
  clearOutput: () => void;
  onNavigate?: (section: string) => void;
  requestPassword?: () => Promise<string>;
}

export type CommandHandler = (
  args: string[],
  context: CommandContext
) => TerminalLine[] | Promise<TerminalLine[]>;

export interface CommandDefinition {
  handler: CommandHandler;
  description: string;
}
