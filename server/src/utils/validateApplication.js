
const validateApplication = (data) => {
  const errors = {}

  if (!data.company || !data.company.trim()) {
    errors.company = 'Company name is required'
  }

  if (!data.position || !data.position.trim()) {
    errors.position = 'Job position is required'
  }

  const validStatuses = [
    'Applied',
    'Interview',
    'Offer',
    'Rejected'
  ]

  if (
    data.status &&
    !validStatuses.includes(data.status)
  ) {
    errors.status = 'Invalid application status'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export default validateApplication
