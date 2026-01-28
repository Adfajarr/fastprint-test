<?php

namespace App\Console\Commands;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\Status;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class FetchProductFastPrint extends Command
{

    protected $signature = 'fetch:fastprint-product';
    protected $description = 'Fetch FastPrint product data';

   public function handle()
    {
        $this->info('Fetching FastPrint product data...');

        $date = now()->format('d-m-y');
        $password = md5("bisacoding-$date");

        $response = Http::asForm()->post(env('FASTPRINT_API_URL'), [
            'username' => env('FASTPRINT_USERNAME'),
            'password' => $password,
        ]);

        if (!$response->successful()) {
            $this->error('Failed to fetch data from FastPrint API');
            return;
        }

        $responseData = $response->json();

        if (!isset($responseData['data'])) {
            $this->error('Key "data" tidak ditemukan di response');
            return;
        }

        foreach ($responseData['data'] as $item) {

            $kategori = Kategori::firstOrCreate([
                'nama_kategori' => $item['kategori']
            ]);

            $status = Status::firstOrCreate([
                'nama_status' => $item['status']
            ]);

            Produk::updateOrCreate(
                ['nama_produk' => $item['nama_produk']],
                [
                    'harga' => $item['harga'],
                    'kategori_id' => $kategori->id,
                    'status_id' => $status->id,
                ]
            );
        }

        $this->info('FastPrint product data fetched and stored successfully.');
    }

}
