import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface OrderNotesSectionProps {
  notes: string;
  onChange: (value: string) => void;
}

export default function OrderNotesSection({
  notes,
  onChange,
}: OrderNotesSectionProps) {
  return (
    <Card>
      <CardHeader className="p-5 md:p-6">
        <CardTitle className="text-lg">Additional Notes</CardTitle>
        <CardDescription>
          Special instructions for your pickup driver (Optional).
        </CardDescription>
      </CardHeader>

      <CardContent className="px-5 pb-5 md:px-6 md:pb-6">
        <Textarea
          value={notes}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Example: Please call me when you arrive..."
          rows={3}
          maxLength={500}
          className="resize-none"
        />
      </CardContent>
    </Card>
  );
}
