import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ahjcfegbqjczfjcskquo.supabase.co' // Put your URL here directly for testing
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoamNmZWdicWpjemZqY3NrcXVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5MTI5OTIsImV4cCI6MjA5NDQ4ODk5Mn0.7SyX-wyzs0WQATr8otTKrF6vNg4uNEdjN35vGqYpj6M' // Put your key here directly for testing

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Submit contact message
export async function submitContactMessage(message: any) {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([
        {
          name: message.name,
          email: message.email,
          message: message.message,
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return { error: error.message }
    }

    console.log('Message saved:', data)
    return { success: true, data }
  } catch (error) {
    console.error('Error:', error)
    return { error: 'Failed to send message' }
  }
}

// Other functions
export async function fetchCertificates() {
  try {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('date', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}

export async function fetchExperiences() {
  try {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('date', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error:', error)
    return []
  }
}