"use client";

export function DeleteButton({ label = "Delete" }: { label?: string }) {
  const onDelete = () => {
    const confirmed = window.confirm("Are you sure you want to delete this content?");
    if (confirmed) {
      window.alert("Delete action queued. Connect this button to API deletion endpoint.");
    }
  };

  return <button type="button" className="tab" onClick={onDelete}>{label}</button>;
}
