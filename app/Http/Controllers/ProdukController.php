<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\Status;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    public function index()
    {
       return Inertia::render('produk/index', [
           'produk' => Produk::with(['kategori','status'])
           ->whereHas('status', fn($query) => 
               $query->where('nama_status', 'Bisa Dijual')
           )->get(),
           'kategori'=> Kategori::all(),
           'status'=> Status::all(),
       ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_produk'=> 'required',
            'harga'=> 'required',
            'kategori_id'=> 'required',
            'status_id'=> 'required',
        ]);

        Produk::create($request->all());

        return redirect()->back()->with('success', 'Produk berhasil ditambahkan');
    }

    public function update(Request $request, Produk $produk)
    {
        $request->validate([
            'nama_produk'=> 'required',
            'harga'=> 'required',
        ]);

        // $produk = Produk::findOrFail($id);
        $produk->update($request->all());

        return redirect()->back()->with('success', 'Produk berhasil diupdate');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Produk $produk)
    {
        $produk->delete();
        return redirect()->back()->with('success', 'Produk berhasil dihapus');
    }
}
