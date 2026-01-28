import { router } from '@inertiajs/react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CreateProduct({ kategori, status }: any) {
    const [open, setOpen] = useState(false);
    const [kategoriId, setKategoriId] = useState('');
    const [statusId, setStatusId] = useState('');

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">+ Tambah Produk</Button>
            </DialogTrigger>

            <DialogContent className="rounded-xl sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold text-slate-800">Tambah Produk</DialogTitle>
                </DialogHeader>

                <form
                    className="space-y-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.target as any;

                        router.post(
                            route('produk.store'),
                            {
                                nama_produk: form.nama_produk.value,
                                harga: form.harga.value,
                                kategori_id: kategoriId,
                                status_id: statusId,
                            },
                            {
                                onSuccess: () => {
                                    setOpen(false);
                                    form.reset();
                                    setKategoriId('');
                                    setStatusId('');
                                },
                            },
                        );
                    }}
                >
                    {/* NAMA PRODUK */}
                    <div className="space-y-1">
                        <Label>Nama Produk</Label>
                        <Input name="nama_produk" placeholder="Contoh: Printer Epson" required />
                    </div>

                    {/* HARGA */}
                    <div className="space-y-1">
                        <Label>Harga</Label>
                        <Input name="harga" type="number" placeholder="1500000" required />
                    </div>

                    {/* KATEGORI */}
                    <div className="space-y-1">
                        <Label>Kategori</Label>
                        <Select value={kategoriId} onValueChange={setKategoriId} required>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                {kategori.map((item: any) => (
                                    <SelectItem key={item.id} value={String(item.id)}>
                                        {item.nama_kategori}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* STATUS */}
                    <div className="space-y-1">
                        <Label>Status</Label>
                        <Select value={statusId} onValueChange={setStatusId} required>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status" />
                            </SelectTrigger>
                            <SelectContent>
                                {status.map((item: any) => (
                                    <SelectItem key={item.id} value={String(item.id)}>
                                        {item.nama_status}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* ACTION */}
                    <div className="pt-2">
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                            Simpan
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
