import { router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function EditProduct({ produk, onClose }: any) {
  if (!produk) return null;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Produk</DialogTitle>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.target as any;

            router.put(
              route("produk.update", produk.id),
              {
                nama_produk: form.nama_produk.value,
                harga: form.harga.value,
              },
              {
                onSuccess: onClose,
              }
            );
          }}
        >
          <div>
            <Label>Nama Produk</Label>
            <Input
              name="nama_produk"
              defaultValue={produk.nama_produk}
              required
            />
          </div>

          <div>
            <Label>Harga</Label>
            <Input
              name="harga"
              type="number"
              defaultValue={produk.harga}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Update
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
