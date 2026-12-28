"""Impor CSV agregat ber-ID lokal ke JSON terpisah tanpa data pribadi."""
import csv
import json
import sys
from pathlib import Path


def load_metrics(rows, known):
    result = {}
    keys = {'reach', 'saves', 'shares', 'profile_visits', 'clicks', 'chats', 'qualified'}
    for line, row in enumerate(rows, 2):
        item = row.get('id')
        if item not in known or item in result or set(row) - keys - {'id'}:
            raise ValueError(f'Baris {line}: periksa ID, duplikasi, dan kolom')
        values = {k: int(v) for k, v in row.items() if k in keys and v}
        if not values or min(values.values()) < 0 or values.get('qualified', 0) > values.get('chats', float('inf')):
            raise ValueError(f'Baris {line}: metrik tidak sah')
        result[item] = values
    if not result:
        raise ValueError('Tidak ada data')
    return result


if __name__ == '__main__':
    source = Path(sys.argv[1])
    calendar = Path('content/calendar/30-day-calendar.json')
    known = {x['id'] for x in json.loads(calendar.read_text('utf-8-sig'))}
    with source.open(encoding='utf-8-sig', newline='') as f:
        metrics = load_metrics(csv.DictReader(f), known)
    target = source.with_suffix('.metrics.json')
    with target.open('x', encoding='utf8') as f:
        json.dump(metrics, f, indent=2)
    print(target)
