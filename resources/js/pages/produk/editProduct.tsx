import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function EditProduct({ produk, kategori = [], status = [], onClose }: any) {
    const [kategoriId, setKategoriId] = useState('');
    const [statusId, setStatusId] = useState('');

    useEffect(() => {
        if (produk && kategori.length && status.length) {
            setKategoriId(String(produk.kategori_id));
            setStatusId(String(produk.status_id));
        }
    }, [produk, kategori, status]);

    if (!produk) return null;

    const submit = (e: any) => {
        e.preventDefault();

        router.put(
            `/produk/${produk.id}`,
            {
                nama_produk: e.target.nama_produk.value,
                harga: e.target.harga.value,
                kategori_id: kategoriId,
                status_id: statusId,
            },
            {
                onSuccess: onClose,
            },
        );
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="rounded-xl bg-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold text-slate-800">Edit Produk</DialogTitle>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-4">
                    {/* NAMA */}
                    <div className="space-y-1">
                        <Label>Nama Produk</Label>
                        <Input name="nama_produk" defaultValue={produk.nama_produk} required />
                    </div>

                    {/* HARGA */}
                    <div className="space-y-1">
                        <Label>Harga</Label>
                        <Input name="harga" type="number" defaultValue={produk.harga} required />
                    </div>

                    {/* KATEGORI */}
                    <div className="space-y-1">
                        <Label>Kategori</Label>
                        <Select value={kategoriId} onValueChange={setKategoriId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {kategori.map((k: any) => (
                                    <SelectItem key={k.id} value={String(k.id)}>
                                        {k.nama_kategori}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* STATUS */}
                    <div className="space-y-1">
                        <Label>Status</Label>
                        <Select value={statusId} onValueChange={setStatusId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status" />
                            </SelectTrigger>
                            <SelectContent>
                                {status.map((s: any) => (
                                    <SelectItem key={s.id} value={String(s.id)}>
                                        {s.nama_status}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* ACTION */}
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                        Update
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
