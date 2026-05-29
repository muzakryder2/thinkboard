import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-hot-toast";
import {
  ArrowLeftIcon,
  ReceiptRussianRubleIcon,
  Trash2Icon,
} from "lucide-react";
import api from "../lib/axios";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error fetching note details:", error);
        toast.error("Failed to fetch note details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchNote();
  }, []);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error deleting note:", error);
      toast.error("Error deleting note.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-bars"></span>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();

    if (!note.title.trim() || !note.content.trim()) {
      toast.error("All fileds are required");
      ReceiptRussianRubleIcon;
    }

    setIsSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Erro saving note:", error);
      toast.error("Error when saving note");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="size-5" />
              Back to Notes
            </Link>
            <button
              className="btn btn-error btn-outline"
              onClick={handleDelete}
            >
              <Trash2Icon className="size-5" />
              Delete Note
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">
              <form onSubmit={handleSave} className="fieldset">
                <label className="label w-full">Title</label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input mb-4 rounded-none w-full"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
                <label className="label w-full">Content</label>
                <textarea
                  className="textarea rounded-none mb-4 w-full h-32"
                  placeholder="Write your note here..."
                  value={note.content}
                  onChange={(e) =>
                    setNote({ ...note, content: e.target.value })
                  }
                >
                  {note.content}
                </textarea>
                <div className="card-actions justify-end">
                  <button
                    className={`btn btn-primary ${false && "px-8"}`}
                    disabled={isSaving}
                    type="submit"
                  >
                    {isSaving ? (
                      <span className="loading loading-bars loading-sm"></span>
                    ) : (
                      "Save Note"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
