// Manage flashcard decks.
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MathText } from "@/lib/mathText";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { useToast } from "@/hooks/useToast";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLoadFailure } from "@/hooks/useLoadFailure";
import { QueryError } from "@/components/QueryError";
import { contentSaveError } from "@/lib/contentGuards";

type Topic = { id: string; name: string };
type FlashcardSet = {
  id: string;
  title: string;
  description: string | null;
  topic_id: string | null;
  topics?: { name: string } | null;
};
type Flashcard = { id: string; set_id: string; front: string; back: string; sort_order: number };

export default function AdminFlashcards() {
  const { toast } = useToast();
  const [sets, setSets] = useState<FlashcardSet[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<FlashcardSet | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topicId, setTopicId] = useState<string>("");
  const [expandedSet, setExpandedSet] = useState<string | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [cardFront, setCardFront] = useState("");
  const [cardBack, setCardBack] = useState("");
  const [editingCard, setEditingCard] = useState<Flashcard | null>(null);
  const { failure, report, clear } = useLoadFailure("flashcard sets");

  const load = async () => {
    clear();
    const [setsRes, topicsRes] = await Promise.all([
      supabase.from("flashcard_sets").select("*, topics(name)").order("created_at", { ascending: false }),
      supabase.from("topics").select("*").order("sort_order"),
    ]);
    // `?? []` on a failed request rendered "No flashcard sets yet" over a console
    // that actually holds data.
    const error = setsRes.error ?? topicsRes.error;
    if (error) {
      report(error);
      setSets([]);
      setTopics([]);
      return;
    }
    setSets(setsRes.data ?? []);
    setTopics(topicsRes.data ?? []);
  };

  useEffect(() => { load(); }, []);

  const loadCards = async (setId: string) => {
    const { data, error } = await supabase.from("flashcards").select("*").eq("set_id", setId).order("sort_order");
    // A failed read looked like a deck that has no cards.
    if (error) {
      report(error);
      setCards([]);
      return;
    }
    setCards(data ?? []);
  };

  const toggleExpand = (setId: string) => {
    if (expandedSet === setId) {
      setExpandedSet(null);
      setCards([]);
    } else {
      setExpandedSet(setId);
      loadCards(setId);
    }
  };

  const saveSet = async () => {
    const payload = {
      title,
      description: description || null,
      topic_id: topicId || null,
    };
    const { error } = editing
      ? await supabase.from("flashcard_sets").update(payload).eq("id", editing.id)
      : await supabase.from("flashcard_sets").insert(payload);
    // The dialog used to close and toast "Set created" for a refused write,
    // leaving the admin with an empty list and no idea why.
    if (error) {
      toast(contentSaveError("Could not save the set", error.message));
      return;
    }
    resetForm();
    load();
    toast({ title: editing ? "Set updated" : "Set created" });
  };

  const deleteSet = async (id: string) => {
    await supabase.from("flashcard_sets").delete().eq("id", id);
    if (expandedSet === id) setExpandedSet(null);
    load();
    toast({ title: "Set deleted" });
  };

  const editSet = (s: FlashcardSet) => {
    setEditing(s);
    setTitle(s.title);
    setDescription(s.description ?? "");
    setTopicId(s.topic_id ?? "");
    setOpen(true);
  };

  const resetForm = () => {
    setOpen(false);
    setEditing(null);
    setTitle("");
    setDescription("");
    setTopicId("");
  };

  const saveCard = async () => {
    if (!expandedSet) return;
    const payload = { set_id: expandedSet, front: cardFront, back: cardBack, sort_order: cards.length };
    const { error } = editingCard
      ? await supabase.from("flashcards").update({ front: cardFront, back: cardBack }).eq("id", editingCard.id)
      : await supabase.from("flashcards").insert(payload);
    // Clearing the form on a refused write threw away what the admin had typed.
    if (error) {
      toast(contentSaveError("Could not save the card", error.message));
      return;
    }
    setCardFront("");
    setCardBack("");
    setEditingCard(null);
    loadCards(expandedSet);
    toast({ title: editingCard ? "Card updated" : "Card added" });
  };

  const deleteCard = async (id: string) => {
    await supabase.from("flashcards").delete().eq("id", id);
    if (expandedSet) loadCards(expandedSet);
    toast({ title: "Card deleted" });
  };

  const startEditCard = (c: Flashcard) => {
    setEditingCard(c);
    setCardFront(c.front);
    setCardBack(c.back);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Flashcard Sets</h1>
          <p className="text-muted-foreground text-sm">Create and manage flashcard sets for student revision</p>
        </div>
        <Dialog open={open} onOpenChange={(v) => { if (!v) resetForm(); else setOpen(true); }}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus className="h-4 w-4" /> New Set</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? "Edit" : "Create"} Flashcard Set</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Title</Label><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Marketing Mix" /></div>
              <div><Label>Description</Label><Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional description" /></div>
              <div>
                <Label>Topic</Label>
                <Select value={topicId} onValueChange={setTopicId}>
                  <SelectTrigger><SelectValue placeholder="Select topic (optional)" /></SelectTrigger>
                  <SelectContent>
                    {topics.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={saveSet} disabled={!title.trim()} className="w-full">{editing ? "Update" : "Create"} Set</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {failure && <QueryError message={failure} onRetry={load} />}

      {sets.length === 0 && (
        <Card className="border-dashed"><CardContent className="py-12 text-center text-muted-foreground"><Layers className="mx-auto h-10 w-10 mb-3 opacity-40" />No flashcard sets yet. Create one to get started.</CardContent></Card>
      )}

      <div className="space-y-3">
        {sets.map((s) => (
          <Card key={s.id} className="overflow-hidden">
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => toggleExpand(s.id)}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                <Layers className="h-5 w-5 text-primary shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-foreground truncate">{s.title}</p>
                  {s.description && <p className="text-xs text-muted-foreground truncate">{s.description}</p>}
                </div>
                {s.topics?.name && <Badge variant="secondary" className="shrink-0 max-w-full">{s.topics.name}</Badge>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="ghost" size="icon" aria-label={`Edit ${s.title}`} title={`Edit ${s.title}`} onClick={(e) => { e.stopPropagation(); editSet(s); }}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" aria-label={`Delete ${s.title}`} title={`Delete ${s.title}`} onClick={(e) => { e.stopPropagation(); deleteSet(s.id); }}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                {expandedSet === s.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </div>

            {expandedSet === s.id && (
              <div className="border-t bg-muted/10 p-4 space-y-4">
                <div className="flex flex-wrap gap-2 items-end">
                  <div className="flex-1 min-w-[9rem]"><Label className="text-xs">Front</Label><Input value={cardFront} onChange={(e) => setCardFront(e.target.value)} placeholder="Question / term" /></div>
                  <div className="flex-1 min-w-[9rem]"><Label className="text-xs">Back</Label><Input value={cardBack} onChange={(e) => setCardBack(e.target.value)} placeholder="Answer / definition" /></div>
                  <div className="ml-auto flex gap-2">
                    <Button onClick={saveCard} disabled={!cardFront.trim() || !cardBack.trim()} size="sm">{editingCard ? "Update" : "Add"}</Button>
                    {editingCard && <Button variant="ghost" size="sm" onClick={() => { setEditingCard(null); setCardFront(""); setCardBack(""); }}>Cancel</Button>}
                  </div>
                </div>

                {cards.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No cards yet. Add your first card above.</p>
                ) : (
                  <div className="space-y-2">
                    {cards.map((c, i) => (
                      <div key={c.id} className="flex items-center gap-3 rounded-lg border bg-background p-3">
                        <span className="text-xs text-muted-foreground w-6">{i + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate"><MathText text={c.front} /></p>
                          <p className="text-xs text-muted-foreground truncate"><MathText text={c.back} /></p>
                        </div>
                        <Button variant="ghost" size="icon" className="h-11 w-11 md:h-8 md:w-8" aria-label={`Edit card “${c.front}”`} title="Edit card" onClick={() => startEditCard(c)}><Pencil className="h-3 w-3" /></Button>
                        <Button variant="ghost" size="icon" className="h-11 w-11 md:h-8 md:w-8" aria-label={`Delete card “${c.front}”`} title="Delete card" onClick={() => deleteCard(c.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
