// ��������h����� ��(n��ð�����
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rvbmfjyuvmgqvshzuzcm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2Ym1manl1dm1ncXZzaHp1emNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTAyODYsImV4cCI6MjA3MDY2NjI4Nn0.w82hTb99_7J5LYnXe_qyLLfuJtV5a_SoBwA8JZKUbnQ';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log('=== ��������ƹ� ===');

// 1. distributors ����n��
try {
  const { data: distributors, error: distributorsError } = await supabase
    .from('distributors')
    .select('*')
    .limit(5);
  
  console.log(' distributors ����:', { distributors, distributorsError });
} catch (err) {
  console.error('L distributors ������:', err);
}

// 2. distributions ����n� ��
try {
  const { data: distributions, error: distributionsError } = await supabase
    .from('distributions')
    .select('*')
    .limit(1);
  
  console.log(' distributions ����:', { distributions, distributionsError });
  
  if (distributions && distributions.length > 0) {
    console.log('=� distributions ����n���:', Object.keys(distributions[0]));
  }
} catch (err) {
  console.error('L distributions ������:', err);
}

// 3. ƹ�(���?enfL
try {
  const testData = {
    distributor_id: 1, // X(Y� distributor_id ��
    recipient_name: 'ƹ�����',
    quantity: 1,
    category: 'ۅ',
    reason: 'ƹ�(',
    unit_price: 8500,
    total_amount: 8500,
  };
  
  console.log('= ƹ����?efL:', testData);
  
  const { data: insertResult, error: insertError } = await supabase
    .from('distributions')
    .insert([testData])
    .select()
    .single();
  
  console.log(' ƹ����?eP�:', { insertResult, insertError });
  
  // ƹ�����Jd
  if (insertResult && insertResult.id) {
    await supabase.from('distributions').delete().eq('id', insertResult.id);
    console.log('=� ƹ�����JdW~W_');
  }
  
} catch (err) {
  console.error('L ƹ����?e���:', err);
}

console.log('=== ��ðB� ===');