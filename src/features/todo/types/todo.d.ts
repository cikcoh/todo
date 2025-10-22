export interface TaskResponse {
  _id: number;
  title: string;
  description?: string;
  dueDate: string;
  priority: string;
  status: string;
  tags?: string[];
}

export interface TransformedTask extends TaskResponse {
  formattedDueDate: string;
  daysDisplay: string;
  formattedPriority: string;
  formattedStatus: string;
  isSelected: boolean;
}

export interface TaskPayload {
  title: string;
  description?: string;
  dueDate: string;
  priority: string;
  status: string;
}

export interface TodoState {
  todos: Todo[];
}
